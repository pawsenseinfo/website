"""Private address list and contact inbox shared by the HTTP app and operator CLI."""
from contextlib import closing
from hashlib import sha256
import os
from pathlib import Path
import secrets
import sqlite3
import time

PROJECT = Path(__file__).resolve().parents[1]
if os.name == "nt":
    STATE_HOME = Path(os.environ.get("LOCALAPPDATA") or Path.home() / "AppData" / "Local")
else:
    STATE_HOME = Path(os.environ.get("XDG_STATE_HOME") or Path.home() / ".local" / "state")
DEFAULT_DB = STATE_HOME / "PawSense" / "preview" / "contacts.sqlite3"
CONSENT_VERSION = "launch-updates-v1"
RECEIPT_LIFETIME = 30 * 60

SCHEMA = """
CREATE TABLE IF NOT EXISTS subscribers (
    email TEXT PRIMARY KEY, lang TEXT NOT NULL, room TEXT,
    consent_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, consent_version TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY, email TEXT NOT NULL, message TEXT NOT NULL, lang TEXT NOT NULL,
    purpose TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(email,message,purpose)
);
CREATE TABLE IF NOT EXISTS receipts (
    digest BLOB PRIMARY KEY, email TEXT REFERENCES subscribers(email) ON DELETE CASCADE,
    expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS receipts_expiry ON receipts(expires);
"""


class Inbox:
    def __init__(self, path=DEFAULT_DB):
        self.path = Path(path).expanduser().resolve()
        for directory in ("dist", "public", "yayin"):
            if self.path.is_relative_to((PROJECT / directory).resolve()):
                raise ValueError("Choose a private database path outside website asset directories")
        self.path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        os.close(os.open(self.path, os.O_RDWR | os.O_CREAT, 0o600))
        with closing(self.connect()) as conn:
            conn.execute("PRAGMA journal_mode=WAL")
            conn.executescript(SCHEMA)

    def connect(self):
        conn = sqlite3.connect(self.path, timeout=6)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys=ON")
        return conn

    def subscribe(self, email, lang, room=None):
        token = secrets.token_urlsafe(32)
        now = int(time.time())
        with closing(self.connect()) as conn, conn:
            conn.execute("DELETE FROM receipts WHERE expires <= ?", (now,))
            row = conn.execute(
                "INSERT INTO subscribers (email,lang,room,consent_version) VALUES (?,?,?,?) "
                "ON CONFLICT(email) DO NOTHING", (email, lang, room, CONSENT_VERSION)
            )
            # Every submission receives the same response. Only the first subscriber's
            # receipt can set their preference, without authorizing edits by email.
            owner = email if row.rowcount else None
            conn.execute("INSERT INTO receipts VALUES (?,?,?)", (
                sha256(token.encode()).digest(), owner, now + RECEIPT_LIFETIME
            ))
        return token

    def save_room(self, token, room):
        now = int(time.time())
        with closing(self.connect()) as conn, conn:
            conn.execute("DELETE FROM receipts WHERE expires <= ?", (now,))
            row = conn.execute("SELECT email FROM receipts WHERE digest=?",
                               (sha256(token.encode()).digest(),)).fetchone()
            if row is None:
                return False
            if row["email"] is not None:
                conn.execute("UPDATE subscribers SET room=? WHERE email=? AND room IS NULL",
                             (room, row["email"]))
            return True

    def inquire(self, email, message, lang, purpose):
        with closing(self.connect()) as conn, conn:
            conn.execute("INSERT INTO inquiries (email,message,lang,purpose) VALUES (?,?,?,?) "
                         "ON CONFLICT(email,message,purpose) DO NOTHING", (email, message, lang, purpose))

    def entries(self, collection):
        queries = {
            "subscribers": "SELECT email, lang, room, consent_version, consent_at FROM subscribers ORDER BY consent_at, email",
            "inquiries": "SELECT id, email, purpose, message, lang, created_at FROM inquiries ORDER BY id",
        }
        with closing(self.connect()) as conn:
            yield from (dict(row) for row in conn.execute(queries[collection]))

    def remove(self, collection, key):
        with closing(self.connect()) as conn, conn:
            queries = {"subscribers": "DELETE FROM subscribers WHERE email=?",
                       "inquiries": "DELETE FROM inquiries WHERE id=?"}
            return conn.execute(queries[collection], (key,)).rowcount

