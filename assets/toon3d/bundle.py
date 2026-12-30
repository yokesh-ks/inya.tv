"""Bundle a scene that uses the library into one script for a HyperFrames page.

In a production's build.py:

    REPO = next(p for p in pathlib.Path(__file__).resolve().parents if (p / ".agents").is_dir())
    sys.path.insert(0, str(REPO / "assets/toon3d"))
    import bundle
    bundle.bundle(HERE / "r3f/main.jsx", HERE / "video/assets/scene.js")

The scene imports from "@toon3d/...". Run `npm ci` in assets/toon3d once first.
"""
import os
import pathlib
import re
import subprocess

LIB = pathlib.Path(__file__).resolve().parent


def bundle(entry, outfile):
    modules = LIB / "node_modules"
    if not (modules / ".bin/esbuild").exists():
        raise SystemExit(f"run: npm ci --prefix {LIB}")
    subprocess.run([
        str(modules / ".bin/esbuild"), str(entry), "--bundle", "--minify", "--format=iife", "--jsx=automatic",
        "--loader:.svg=dataurl", "--loader:.glb=binary", '--define:process.env.NODE_ENV="production"', f"--alias:@toon3d={LIB}",
        # frames are seeked, so the libraries get a seeded random and no animation-frame loop
        "--define:Math.random=__random", "--define:requestAnimationFrame=__raf", "--define:window.requestAnimationFrame=__raf",
        "--banner:js=var __seed=1,__random=()=>(__seed=__seed*16807%2147483647)/2147483647,__raf=()=>0;",
        "--log-level=warning", f"--outfile={outfile}",
    ], env={**os.environ, "NODE_PATH": str(modules)}, check=True)
    # three's own render loop is never started; take its frame requests out
    outfile = pathlib.Path(outfile)
    code = outfile.read_text(encoding="utf-8")
    outfile.write_text(re.sub(r"\b\w+=\w+\.requestAnimationFrame\(\w+\)", "0", code), encoding="utf-8")
