"""Build the gallery page and photograph it to gallery/gallery.png.

    python3 assets/toon3d/gallery/build.py
"""
import pathlib
import shutil
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
LIB = HERE.parent
sys.path.insert(0, str(LIB))
import bundle  # noqa: E402

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:1080px; height:1920px; overflow:hidden; background:#34353b; }
#root { width:100%; height:100%; position:relative; font-family:Arial,sans-serif; }
#world, #ovl { position:absolute; left:0; top:0; width:1080px; height:1920px; }
.name { position:absolute; width:270px; text-align:center; color:#fff; font-weight:700; font-size:28px; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="1" data-width="1080" data-height="1920">
<canvas id="world" class="clip" data-start="0" data-duration="1" data-track-index="1" width="1080" height="1920"></canvas>
<div id="ovl" class="clip" data-start="0" data-duration="1" data-track-index="2"></div>
</div>
<script>
(function(){
  var clock = { t: 0 }, host = { render: null }; window.__scene = host;
  window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {};
  window.__hf.buildReady["scene"] = new Promise(function(r){ host.ready = r; });
  var tl = gsap.timeline({ paused: true });
  tl.to(clock, { t: 1, duration: 1, ease: "none", onUpdate: function(){ if (host.render) host.render(clock.t); } }, 0);
  window.__timelines = { main: tl };
})();
</script>
<script src="assets/scene.js"></script>
</body>
</html>
"""

video = HERE / "video"
(video / "assets").mkdir(parents=True, exist_ok=True)
(video / "index.html").write_text(PAGE, encoding="utf-8")
shutil.copy(LIB.parent / "engine/hyperframes.json", video / "hyperframes.json")
bundle.bundle(HERE / "main.jsx", video / "assets/scene.js")
shots = HERE / "shots"
subprocess.run(["npx", "hyperframes", "snapshot", str(video), "--at", "0.5", "--no-end", "--timeout", "90000", "-o", str(shots)], check=True)
shutil.copy(next(shots.glob("frame-00*.png")), HERE / "gallery.png")
print(HERE / "gallery.png")
