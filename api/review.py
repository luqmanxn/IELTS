"""POST /api/review on Vercel.

{"text": "a full Task 1 or Task 2 answer, 151 to 339 words"}

Returns the examiner's band, four criteria comments, a verdict, and the same
answer written better. Read-only, but it spends one model call, so the 300s
maxDuration in vercel.json covers it.
"""

import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
for folder in (HERE, os.path.dirname(HERE)):
    if folder not in sys.path:
        sys.path.insert(0, folder)

import server as magazine  # noqa: E402 - the path above has to come first


class handler(magazine.ApiHandler):
    def do_GET(self):
        self.send_json({"error": "Use POST.", "code": "bad-request"}, 405)

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(length).decode("utf-8", "replace") or "{}")
        except Exception:  # noqa: BLE001
            self.send_json({"error": "Bad request.", "code": "bad-request"}, 400)
            return

        self.send_json(*magazine.review_payload(body.get("text")))
