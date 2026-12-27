#!/usr/bin/env python3
"""Render a 3D carousel: python3 render_3d.py output-carousel/<date>-<slug>/ [slide ...]

Reads <folder>/work/slides.yaml (a list of slides; stage3d.html documents the keys) and the
optional work/props.js, photographs the slides with the local Chrome and writes slide-NN.jpg,
contact-sheet.png, cover-grid.png and manifest.json. Name slide numbers to redo only those.
Needs Chrome, Pillow and PyYAML. The page loads three.js from jsdelivr, so it needs a network.
"""
import json, os, pathlib, subprocess, sys

import yaml
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[3]
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

out = pathlib.Path(sys.argv[1]).resolve()
work = out / "work"
spec = yaml.safe_load((work / "slides.yaml").read_text())
for n, s in enumerate(spec, 1):
    if not s.get("title") or not s.get("alt"):
        sys.exit(f"slide {n}: needs a title and an alt line")
alts = [s["alt"] for s in spec]
only = [int(a) for a in sys.argv[2:]] or range(1, len(spec) + 1)
props = (HERE / "props3d.js").read_text()
if (work / "props.js").exists():
    props += (work / "props.js").read_text()
fonts = "".join(
    f"@font-face{{font-family:P;font-weight:{w};src:url('{(ROOT / 'assets/fonts' / f).as_uri()}')}}"
    for f, w in (("Poppins-Bold.ttf", 700), ("Poppins-ExtraBold.ttf", 800)))
page = work / "slides.html"
page.write_text((HERE / "stage3d.html").read_text()
                .replace("__FONTS__", fonts)
                .replace("__LOGO__", (ROOT / "apps/web/public/icon-512.png").as_uri())
                .replace("__PROPS__", props)
                .replace("__SPEC__", json.dumps(spec).replace("</", "<\\/")))

for n in only:
    png, jpg = work / f"slide-{n:02}.png", out / f"slide-{n:02}.jpg"
    png.unlink(missing_ok=True)
    run = subprocess.run(
        [CHROME, "--headless=new", "--hide-scrollbars", "--allow-file-access-from-files",
         "--enable-logging=stderr", "--force-device-scale-factor=1", "--window-size=1080,1080",
         "--virtual-time-budget=10000", f"--screenshot={png}", f"{page.as_uri()}?s={n}"],
        capture_output=True, text=True, timeout=90)
    errors = [l for l in run.stderr.splitlines() if "CONSOLE" in l and "Uncaught" in l]
    if errors or not png.exists():
        sys.exit(f"slide {n} failed:\n" + "\n".join(errors or [run.stderr[-600:]]))
    Image.open(png).convert("RGB").save(jpg, quality=92)
    print("slide", n)

files = [out / f"slide-{n:02}.jpg" for n in range(1, len(spec) + 1)]
if not all(f.exists() for f in files):
    sys.exit(0)
slides = [Image.open(f) for f in files]

cols = 5
sheet = Image.new("RGB", (cols * 376 + 16, -(-len(slides) // cols) * 376 + 16), "#dddddd")
for i, im in enumerate(slides):
    sheet.paste(im.resize((360, 360)), (16 + i % cols * 376, 16 + i // cols * 376))
sheet.save(out / "contact-sheet.png")
slides[0].crop((135, 0, 945, 1080)).resize((270, 360)).save(out / "cover-grid.png")
(out / "manifest.json").write_text(json.dumps(
    {"slides": [{"file": f"slide-{n:02}.jpg", "bytes": (out / f"slide-{n:02}.jpg").stat().st_size, "alt": a}
                for n, a in enumerate(alts, 1)]}, indent=1) + "\n")
