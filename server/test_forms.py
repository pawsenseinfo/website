"""Regression coverage for real submissions, private reads and the local video preview."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
import io
import json
from pathlib import Path
import re
import tempfile
import unittest
from urllib.parse import urlencode
from wsgiref.util import setup_testing_defaults

from forms import Application
from service import Preview
from storage import Inbox


class FormsTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.inbox = Inbox(self.root / "private" / "inbox.sqlite3")
        self.app = Application(self.inbox, ["http://localhost:4322"])
        self.signup = {"email":"person@example.invalid","consent":True,"lang":"en"}
        self.note = {"email":"partner@example.invalid","message":"Hello team!","lang":"en"}

    def request(self, path, data=None, method="POST", native=False, raw=None, app=None, **extra):
        env = {}
        setup_testing_defaults(env)
        media = "application/x-www-form-urlencoded" if native else "application/json"
        if raw is None:
            raw = (urlencode(data or {}) if native else json.dumps(data)).encode()
        env.update(REQUEST_METHOD=method, PATH_INFO=path, CONTENT_TYPE=media,
                   CONTENT_LENGTH=str(len(raw)), REMOTE_ADDR="127.0.0.1", HTTP_ORIGIN="http://localhost:4322")
        env["wsgi.input"] = io.BytesIO(raw)
        env.update(extra)
        headers = {}
        def start(status, pairs):
            headers.update(pairs)
            headers["status"] = int(status.split()[0])
        result = b"".join((app or self.app)(env, start))
        if headers.get("Content-Type", "").startswith("application/json") and result:
            result = json.loads(result)
        return headers, result

    def test_receipts_are_indistinguishable_and_only_the_owner_can_set_room_once(self):
        _, first = self.request("/api/subscribe", self.signup)
        _, duplicate = self.request("/api/subscribe", {**self.signup, "email":" Person@EXAMPLE.invalid "})
        self.assertEqual(first.keys(), duplicate.keys())
        self.assertNotEqual(first["receipt"], duplicate["receipt"])
        for receipt, room in [(duplicate["receipt"],"kitchen"),(first["receipt"],"study"),(first["receipt"],"other")]:
            self.assertEqual(self.request("/api/subscribe/room", {"receipt":receipt,"room":room})[1], {"ok":True})
        app2 = Inbox(self.inbox.path)
        stored = list(app2.entries("subscribers"))
        self.assertEqual(len(stored), 1)
        self.assertEqual(stored[0]["room"], "study")
        self.assertEqual(stored[0]["email"], "person@example.invalid")
        self.assertTrue(stored[0]["consent_at"] and stored[0]["consent_version"])
        self.assertEqual(app2.remove("subscribers",stored[0]["email"]),1)
        self.assertEqual(list(app2.entries("subscribers")),[])
        self.assertEqual(self.request("/api/subscribe/room", {"receipt":first["receipt"],"room":"kitchen"})[0]["status"],400)

    def test_racing_subscriptions_grant_only_one_owner(self):
        with ThreadPoolExecutor(max_workers=4) as ex:
            tokens = list(ex.map(lambda _: self.inbox.subscribe("race@example.invalid","tr"),range(10)))
        self.assertEqual(len(set(tokens)),10)
        with closing(self.inbox.connect()) as conn:
            self.assertEqual(conn.execute("SELECT COUNT(email),COUNT(*) FROM receipts").fetchone()[:],(1,10))

    def test_survey_expiry_and_room_validation(self):
        result = self.request("/api/subscribe",self.signup)[1]
        with closing(self.inbox.connect()) as conn, conn:
            conn.execute("UPDATE receipts SET expires=0")
        self.assertEqual(self.request("/api/subscribe/room",{"room":"study","receipt":result["receipt"]})[1]["error"],"invalid_receipt")
        self.assertEqual(self.request("/api/subscribe/room",{"room":"unlisted","receipt":result["receipt"]})[1]["error"],"invalid_room")

    def test_inquiries_persist_private_and_retry_idempotently(self):
        for _ in range(2):
            self.assertEqual(self.request("/api/contact",self.note)[1],{"ok":True})
        self.assertEqual(self.request("/api/contact",{**self.note,"purpose":"privacy"})[1],{"ok":True})
        rows = list(Inbox(self.inbox.path).entries("inquiries"))
        self.assertEqual([r["purpose"] for r in rows],["partnership","privacy"])
        for row in rows:
            self.assertEqual(self.inbox.remove("inquiries",row["id"]),1)
        self.assertEqual(list(self.inbox.entries("inquiries")),[])
        self.assertEqual(self.request("/api/contact",method="GET")[0]["status"],405)
        self.assertEqual(self.request("/api/admin",method="GET")[0]["status"],404)

    def test_invalid_requests_are_not_saved(self):
        for mutation in ({"email":"a b@"},{"consent":"true"},{"lang":"xx"}):
            self.assertEqual(self.request("/api/subscribe",{**self.signup,**mutation})[0]["status"],400)
        for bad in ("sh", "\ud800 text"):
            self.assertEqual(self.request("/api/contact",{**self.note,"message":bad})[0]["status"],400)
        self.assertEqual(self.request("/api/subscribe",self.signup,HTTP_ORIGIN="https://elsewhere.test")[0]["status"],403)
        self.assertEqual(self.request("/api/subscribe",self.signup,HTTP_ORIGIN="")[0]["status"],403)
        self.assertEqual(self.request("/api/subscribe",self.signup,HTTP_ORIGIN="null")[0]["status"],403)
        self.assertEqual(self.request("/api/subscribe",raw=b"{bad")[0]["status"],400)
        self.assertEqual(self.request("/api/contact",raw=b"x"*65537)[0]["status"],413)
        self.assertEqual(self.request("/api/subscribe",raw=b"",CONTENT_LENGTH="")[0]["status"],411)
        self.assertEqual(self.request("/api/subscribe",{**self.signup,"website":"robot"})[0]["status"],200)
        self.assertEqual(list(self.inbox.entries("subscribers")),[])
        self.assertEqual(list(self.inbox.entries("inquiries")),[])

    def test_rate_limit_and_spoofed_address(self):
        for i in range(12):
            self.assertEqual(self.request("/api/contact",self.note,HTTP_X_REAL_IP=str(i))[0]["status"],200)
        headers,res=self.request("/api/contact",self.note,HTTP_X_REAL_IP="new")
        self.assertEqual((headers["status"],res["error"]),(429,"rate_limited"))
        self.assertIn("Retry-After",headers)
        self.assertEqual(self.request("/api/contact",self.note,REMOTE_ADDR="127.0.0.2")[0]["status"],200)

    def test_no_js_form_returns_private_localized_receipt(self):
        headers,html=self.request("/api/subscribe",{**self.signup,"consent":"on"},native=True)
        self.assertEqual(headers["Cache-Control"],"no-store")
        self.assertEqual(headers["Referrer-Policy"],"same-origin")
        self.assertIn(b'Which room',html)
        receipt=re.search(rb'name="receipt" value="([^"]+)"',html)[1].decode()
        self.assertNotIn(self.signup["email"].encode(),html)
        self.assertIn(b'/api/subscribe/room',html)
        survey_headers,_=self.request("/api/subscribe/room",{"receipt":receipt,"room":"other"})
        self.assertEqual(survey_headers["Referrer-Policy"],"no-referrer")
        _,success=self.request("/api/subscribe/room",{"receipt":receipt,"room":"other","lang":"en"},native=True)
        self.assertIn(b'Thank you',success)
        _,native=self.request("/api/contact",{**self.note,"purpose":"privacy"},native=True)
        self.assertIn(b'/en/privacy/#basvuru',native)
        self.assertEqual(self.request("/api/subscribe",{},native=True)[0]["status"],400)

    def test_preview_supports_range_head_and_keeps_storage_private(self):
        public=self.root/"public"
        public.mkdir()
        (public/"movie.mp4").write_bytes(b"0123456789")
        app=Preview(public,self.app)
        for header,span,body in [("bytes=3-6","bytes 3-6/10",b"3456"),("bytes=-2","bytes 8-9/10",b"89")]:
            hdr,raw=self.request("/movie.mp4",method="GET",app=app,HTTP_RANGE=header)
            self.assertEqual((hdr["status"],hdr["Content-Range"],raw),(206,span,body))
        hdr,raw=self.request("/movie.mp4",method="HEAD",app=app)
        self.assertEqual((hdr["status"],hdr["Content-Length"],raw),(200,"10",b""))
        self.assertEqual(self.request("/movie.mp4",method="GET",app=app,HTTP_RANGE="bytes=99-")[0]["status"],416)
        for path in ("/", "/.astro/private-inbox/contacts.sqlite3", "/../private/inbox.sqlite3", "/api/private"):
            self.assertEqual(self.request(path,method="GET",app=app)[0]["status"],404)
        link=public/"data.sqlite3"
        try:
            link.symlink_to(self.inbox.path)
        except OSError:  # Some Windows accounts lack permission to create symlinks.
            return
        self.assertEqual(self.request("/data.sqlite3",method="GET",app=app)[0]["status"],404)


if __name__=="__main__":
    unittest.main()

