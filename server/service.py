"""Serve the local static preview and forms, or read the private inbox from the host."""
import argparse
import json
from http import HTTPStatus
import mimetypes
import os
from pathlib import Path
import re
from socketserver import ThreadingMixIn
from wsgiref.simple_server import WSGIRequestHandler, WSGIServer, make_server

from forms import Application, Invalid, email_address
from storage import DEFAULT_DB, PROJECT, Inbox


def byte_span(header, size):
    match = re.fullmatch(r"bytes=(\d*)-(\d*)", header.strip())
    if not match or not any(match.groups()) or not size:
        raise ValueError
    first, last = match.groups()
    if not first:
        count = int(last)
        if count < 1:
            raise ValueError
        return max(0, size - count), size - 1
    start = int(first)
    end = min(int(last), size - 1) if last else size - 1
    if start > end:
        raise ValueError
    return start, end


def chunks(path, start, count):
    with path.open("rb") as stream:
        stream.seek(start)
        while count:
            data = stream.read(min(128 * 1024, count))
            if not data:
                break
            count -= len(data)
            yield data


class Preview:
    def __init__(self, directory, api):
        self.directory = directory.resolve()
        self.api = api

    def __call__(self, env, start_response):
        def reply(status, headers=(), body=()):
            start_response(f"{status} {HTTPStatus(status).phrase}", list(headers))
            return body

        path = env.get("PATH_INFO", "")
        if path == "/api" or path.startswith("/api/"):
            return self.api(env, start_response)
        if env["REQUEST_METHOD"] not in ("GET", "HEAD"):
            return reply(405, [("Allow", "GET, HEAD"), ("Content-Length", "0")])
        try:
            logical = path.encode("latin1").decode("utf-8")
            parts = [s for s in logical.split("/") if s]
            if any(s.startswith(".") or "\\" in s or ":" in s or "\x00" in s for s in parts):
                raise ValueError
            requested = self.directory.joinpath(*parts)
            if requested.is_dir():
                requested = requested / "index.html"
            requested = requested.resolve(strict=True)
            if not requested.is_file() or not requested.is_relative_to(self.directory):
                raise ValueError
            attrs = requested.stat()
        except (ValueError, OSError, RuntimeError):
            return reply(404, [("Content-Length", "0")])
        size = attrs.st_size
        etag = f'"{attrs.st_mtime_ns:x}-{size:x}"'
        headers = [("ETag", etag), ("Cache-Control", "no-cache"), ("Accept-Ranges", "bytes"),
                   ("X-Content-Type-Options", "nosniff")]
        if etag in env.get("HTTP_IF_NONE_MATCH", "").split(", "):
            return reply(304, headers)
        content_type = mimetypes.guess_type(requested.name)[0] or "application/octet-stream"
        if requested.suffix == ".js":
            content_type = "text/javascript"
        headers.append(("Content-Type", content_type))
        start, count, status = 0, size, 200
        range_header = env.get("HTTP_RANGE", "")
        if range_header and env.get("HTTP_IF_RANGE", etag) == etag:
            try:
                start, end = byte_span(range_header, size)
            except ValueError:
                return reply(416, headers + [("Content-Range", f"bytes */{size}"), ("Content-Length", "0")])
            count, status = end - start + 1, 206
            headers.append(("Content-Range", f"bytes {start}-{end}/{size}"))
        headers.append(("Content-Length", str(count)))
        return reply(status, headers, chunks(requested, start, count) if env["REQUEST_METHOD"] == "GET" else ())


class LocalHTTPServer(ThreadingMixIn, WSGIServer):
    daemon_threads = True

    def get_request(self):
        sock, address = super().get_request()
        sock.settimeout(15)
        return sock, address


class QuietRequests(WSGIRequestHandler):
    def log_message(self, fmt, *args):
        pass


def database_arg(cmd):
    cmd.add_argument("--db", type=Path, default=os.environ.get("PAWSENSE_DB", DEFAULT_DB),
                     help="Private SQLite path (default from PAWSENSE_DB or local per-user state)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    args = parser.add_subparsers(dest="command", required=True)
    serve = args.add_parser("serve", help="Run local preview on loopback")
    serve.add_argument("--port", type=int, default=4323)
    serve.add_argument("--public-dir", type=Path, default=PROJECT / "dist")
    listing = args.add_parser("list", help="Print private subscriber or inquiry records, one JSON object per line")
    listing.add_argument("collection", choices=("subscribers", "inquiries"))
    remove = args.add_parser("remove-subscriber", help="Erase a subscriber after confirming their request")
    remove.add_argument("email", nargs="?", help="If omitted, prompt for the email address")
    erase = args.add_parser("remove-inquiry", help="Erase a processed inquiry by its numeric ID")
    erase.add_argument("id", type=int)
    for command in (serve, listing, remove, erase):
        database_arg(command)
    opt = parser.parse_args()
    if opt.command == "serve":
        directory = opt.public_dir.resolve()
        if not (directory / "index.html").is_file():
            parser.error("Build the site first, or pass its compiled --public-dir")
        if opt.db.resolve().is_relative_to(directory):
            parser.error("The inbox database must be outside the served directory")
        if not 1 <= opt.port <= 65535:
            parser.error("Invalid local port")
        origins = {f"http://{host}:{port}" for host in ("localhost", "127.0.0.1")
                   for port in (4321, 4322, opt.port)}
        if os.environ.get("PAWSENSE_ORIGIN"):
            origins.add(os.environ["PAWSENSE_ORIGIN"].rstrip("/"))
        app = Preview(directory, Application(Inbox(opt.db), origins))
        with make_server("127.0.0.1", opt.port, app, LocalHTTPServer, QuietRequests) as server:
            print(f"PawSense preview http://127.0.0.1:{opt.port}/", flush=True)
            server.serve_forever()
        return
    if not opt.db.is_file():
        parser.error("Private inbox not found at the configured database path")
    inbox = Inbox(opt.db)
    if opt.command == "list":
        for item in inbox.entries(opt.collection):
            print(json.dumps(item, ensure_ascii=True))
    elif opt.command == "remove-inquiry":
        print("Removed:", inbox.remove("inquiries", opt.id))
    else:
        try:
            key = email_address(opt.email or input("Subscriber email: "))
        except Invalid:
            parser.error("Invalid subscriber email")
        print("Removed:", inbox.remove("subscribers", key))


if __name__ == "__main__":
    main()

