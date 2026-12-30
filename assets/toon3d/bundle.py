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


def page(html, work):
    """Bundle the module script of a plain three.js page so it can use the library.

    In the script, `build(name, options)` returns a library model, `redraw(texture, ...)`
    redraws a live one and `logo` is the inya.tv logo. Returns the new page; the bundle
    is written to <work>/video/assets/scene.js.
    """
    work = pathlib.Path(work)
    m = re.search(r'<script type="module">\n(.*?)</script>', html, re.S)
    body = re.sub(r'^import \* as THREE from "[^"]+";\n', "", m.group(1), flags=re.M)
    body = re.sub(r"\bfunction redraw\(", "function redrawBoard(", body)
    body = re.sub(r"\bredraw\(", "redrawBoard(", body)
    entry = work / "scene.entry.js"
    entry.write_text(
        'import * as THREE from "three";\nimport { loadModels, build } from "@toon3d/core/load.js";\n'
        'import { redraw } from "@toon3d/core/util.js";\nimport logoUrl from "@toon3d/core/logo-light.svg";\n'
        "(async () => {\nawait loadModels();\nconst logo = new Image(); logo.src = logoUrl; await logo.decode();\n"
        + body + "\n})();\n", encoding="utf-8")
    bundle(entry, work / "video/assets/scene.js")
    return html[:m.start()] + '<script src="assets/scene.js"></script>' + html[m.end():]
