"""WSGI application for PawSense launch updates and private inquiries."""
from collections import OrderedDict
from hashlib import blake2b
from http import HTTPStatus
import json
import logging
import os
import re
import secrets
import sqlite3
from threading import Lock
from time import monotonic
from urllib.parse import parse_qs

from native_forms import ROOMS, render
from storage import Inbox

SUBSCRIBE, SURVEY, CONTACT = "/api/subscribe", "/api/subscribe/room", "/api/contact"
ROUTES = (SUBSCRIBE, SURVEY, CONTACT)
MAX_BODY = 64 * 1024
RECEIPT = re.compile(r"[A-Za-z0-9_-]{43}")
LOCAL_PART = re.compile(r"[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+")
DNS_LABEL = re.compile(r"[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?")
LOG = logging.getLogger("pawsense.forms")


class Invalid(Exception):
    def __init__(self, error, status=400):
        super().__init__(error)
        self.error = error
        self.status = status


def email_address(value):
    if not isinstance(value, str) or len(value.strip()) > 254 or value.count("@") != 1:
        raise Invalid("invalid_email")
    local, domain = value.strip().split("@")
    try:
        domain = domain.encode("idna").decode("ascii").lower()
    except UnicodeError:
        raise Invalid("invalid_email") from None
    if (len(local) > 64 or not LOCAL_PART.fullmatch(local) or local[0] == "." or
        local[-1] == "." or ".." in local or "." not in domain or
        len(local) + 1 + len(domain) > 254 or any(not DNS_LABEL.fullmatch(s) for s in domain.split("."))):
        raise Invalid("invalid_email")
    return local.lower() + "@" + domain


class Limits:
    def __init__(self, seconds=600, maximum=4096):
        self.seconds = seconds
        self.maximum = maximum
        self.buckets = OrderedDict()
        self.key = secrets.token_bytes(32)
        self.lock = Lock()

    def admit(self, client, route):
        now = monotonic()
        fingerprint = blake2b(client.encode(), key=self.key, digest_size=16).digest()
        key = (fingerprint, route)
        with self.lock:
            while self.buckets and next(iter(self.buckets.values()))[0] <= now:
                self.buckets.popitem(last=False)
            if key not in self.buckets:
                if len(self.buckets) >= self.maximum:
                    return False
                self.buckets[key] = (now + self.seconds, 0)
            end, count = self.buckets[key]
            if count >= (12 if route == CONTACT else 24):
                return False
            self.buckets[key] = (end, count + 1)
            return True


class Application:
    def __init__(self, inbox, origins, trusted_proxy=False):
        self.inbox = inbox
        self.origins = frozenset(origins)
        self.proxy = trusted_proxy
        self.limits = Limits()

    def read(self, env, native):
        if not native and env.get("CONTENT_TYPE", "").split(";")[0].strip().lower() != "application/json":
            raise Invalid("unsupported_media", 415)
        try:
            length = int(env.get("CONTENT_LENGTH", ""))
        except (TypeError, ValueError):
            raise Invalid("invalid_length", 411) from None
        if not 0 < length <= MAX_BODY:
            raise Invalid("too_large" if length > MAX_BODY else "invalid_request", 413 if length > MAX_BODY else 400)
        try:
            body = env["wsgi.input"].read(length)
            if len(body) != length:
                raise Invalid("invalid_request")
            raw = body.decode("utf-8")
            if native:
                fields = parse_qs(raw, keep_blank_values=True, max_num_fields=12, errors="strict")
                if any(len(values) != 1 for values in fields.values()):
                    raise Invalid("invalid_request")
                data = {key: values[0] for key, values in fields.items()}
            else:
                data = json.loads(raw)
            if not isinstance(data, dict):
                raise Invalid("invalid_request")
            return data
        except (UnicodeError, ValueError, RecursionError):
            raise Invalid("invalid_request") from None

    def submit(self, path, data, lang, native):
        if data.get("website"):
            return {"ok": True, **({"receipt": secrets.token_urlsafe(32)} if path == SUBSCRIBE else {})}
        if path == SURVEY:
            token, room = data.get("receipt"), data.get("room")
            if room not in ROOMS:
                raise Invalid("invalid_room")
            if not isinstance(token, str) or not RECEIPT.fullmatch(token) or not self.inbox.save_room(token, room):
                raise Invalid("invalid_receipt")
            return {"ok": True}

        email = email_address(data.get("email"))
        if path == SUBSCRIBE:
            consent = data.get("consent")
            if consent is not True and not (native and consent in ("on", "true", "1")):
                raise Invalid("consent_required")
            room = data.get("room")
            if room not in (None, "", *ROOMS):
                raise Invalid("invalid_room")
            return {"ok": True, "receipt": self.inbox.subscribe(email, lang, room or None)}

        message, purpose = data.get("message"), data.get("purpose", "partnership")
        if not isinstance(message, str) or not 5 <= len(message.strip()) <= 3000:
            raise Invalid("invalid_message")
        message = message.strip().replace("\r\n", "\n").replace("\r", "\n")
        if any((ord(c) < 32 and c not in "\n\t") or 0xD800 <= ord(c) <= 0xDFFF for c in message):
            raise Invalid("invalid_message")
        if purpose not in ("partnership", "privacy"):
            raise Invalid("invalid_request")
        self.inbox.inquire(email, message, lang, purpose)
        return {"ok": True}

    def __call__(self, env, start_response):
        path = env.get("PATH_INFO", "")
        native = env.get("CONTENT_TYPE", "").split(";")[0].strip().lower() == "application/x-www-form-urlencoded"
        lang = "en" if env.get("HTTP_ACCEPT_LANGUAGE", "").lower().startswith("en") else "tr"
        purpose = "partnership"
        status = 200
        # A no-referrer HTML document makes Chromium send Origin: null on the next
        # native form POST. Keep the origin for our own follow-up survey only.
        headers = [("Cache-Control", "no-store"), ("X-Content-Type-Options", "nosniff"),
                   ("Referrer-Policy", "same-origin" if native else "no-referrer"), ("X-Robots-Tag", "noindex")]
        try:
            if path not in ROUTES:
                raise Invalid("not_found", 404)
            if env["REQUEST_METHOD"] != "POST":
                headers.append(("Allow", "POST"))
                raise Invalid("method_not_allowed", 405)
            if env.get("HTTP_ORIGIN") not in self.origins:
                raise Invalid("forbidden", 403)
            client = env.get("REMOTE_ADDR", "")
            if self.proxy and client in ("127.0.0.1", "::1"):
                client = env.get("HTTP_X_REAL_IP") or client
            if not self.limits.admit(client, path):
                headers.append(("Retry-After", str(self.limits.seconds)))
                raise Invalid("rate_limited", 429)
            data = self.read(env, native)
            if data.get("lang", "tr") not in ("tr", "en"):
                raise Invalid("invalid_request")
            lang = data.get("lang", "tr")
            purpose = data.get("purpose", "partnership")
            result = self.submit(path, data, lang, native)
        except Invalid as e:
            status, result = e.status, {"ok": False, "error": e.error}
        except (OSError, sqlite3.Error):
            LOG.error("The private inbox could not complete a request")
            status, result = 503, {"ok": False, "error": "unavailable"}
        if native:
            body = render(lang, path, result, purpose)
            headers.extend([("Content-Type", "text/html; charset=utf-8"),
                            ("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'")])
        else:
            body = json.dumps(result, separators=(",", ":")).encode()
            headers.append(("Content-Type", "application/json; charset=utf-8"))
        headers.append(("Content-Length", str(len(body))))
        start_response(f"{status} {HTTPStatus(status).phrase}", headers)
        return [body] if env["REQUEST_METHOD"] != "HEAD" else []


def production():
    origin = os.environ["PAWSENSE_ORIGIN"].rstrip("/")
    if not re.fullmatch(r"https://[A-Za-z0-9.-]+(?::\d+)?", origin):
        raise ValueError("Set PAWSENSE_ORIGIN to the public HTTPS origin")
    path = os.environ["PAWSENSE_DB"]
    return Application(Inbox(path), [origin], trusted_proxy=os.environ.get("PAWSENSE_TRUST_PROXY") == "1")

