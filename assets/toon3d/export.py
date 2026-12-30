"""Write models/*.glb from the sources in source/.

    python3 assets/toon3d/export.py

Needs a Chrome to draw the textures: HyperFrames' headless one, or Google Chrome.
"""
import base64
import functools
import http.server
import json
import pathlib
import subprocess
import tempfile
import threading

import bundle

LIB = pathlib.Path(__file__).resolve().parent


def chrome():
    shells = sorted(pathlib.Path.home().glob(".cache/hyperframes/chrome/chrome-headless-shell/*/*/chrome-headless-shell"))
    for path in [*reversed(shells), pathlib.Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")]:
        if path.exists():
            return str(path)
    raise SystemExit("no Chrome found; run `npx hyperframes browser ensure`")


result, arrived = [], threading.Event()


class Handler(http.server.SimpleHTTPRequestHandler):
    """Serves the export page and takes the finished files back from it."""

    def do_POST(self):
        result.append(self.rfile.read(int(self.headers["Content-Length"])).decode())
        self.send_response(204)
        self.end_headers()
        arrived.set()

    def log_message(self, *args):
        pass


with tempfile.TemporaryDirectory() as tmp:
    tmp = pathlib.Path(tmp)
    bundle.bundle(LIB / "export/main.jsx", tmp / "export.js")
    (tmp / "index.html").write_text('<!doctype html><meta charset="UTF-8"><script src="export.js"></script>', encoding="utf-8")
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(tmp)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = subprocess.Popen([chrome(), "--headless", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
                                "--remote-debugging-port=0", f"--user-data-dir={tmp / 'profile'}",
                                f"http://127.0.0.1:{server.server_port}/index.html"],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        finished = arrived.wait(180)
    finally:
        browser.terminate()
        browser.wait(30)
        server.shutdown()

if not finished:
    raise SystemExit("the export page did not finish")
out = result[0]
if not out.startswith("{"):
    raise SystemExit(out)
(LIB / "models").mkdir(exist_ok=True)
for name, data in json.loads(out).items():
    target = LIB / "models" / f"{name}.glb"
    target.write_bytes(base64.b64decode(data))
    print(f"{target.name}  {target.stat().st_size / 1024:.0f} KB")
