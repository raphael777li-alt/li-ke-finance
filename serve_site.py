#!/usr/bin/env python3

from __future__ import annotations

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

import sync_watchlist_from_excel


ROOT = Path(__file__).resolve().parent
PORT = 8000


class SyncingRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, directory=None, **kwargs):
        super().__init__(*args, directory=str(ROOT if directory is None else directory), **kwargs)

    def do_GET(self):
        request_path = urlparse(self.path).path
        normalized = unquote(request_path)

        if normalized in {"/", "/index.html", "/watchlist.html", "/research.html", "/calendar.html"}:
            try:
                sync_watchlist_from_excel.main()
            except Exception as error:
                print(f"[sync] skipped: {error}")

        super().do_GET()


def main() -> None:
    handler = partial(SyncingRequestHandler, directory=ROOT)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), handler)

    print(f"Serving L&K Finance at http://localhost:{PORT}")
    print("Excel sync runs before each page load.")
    print("Press Control-C to stop the server.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
