"""Turn the shared prop models into JavaScript a scene can inline.

In a production's build.py:

    sys.path.insert(0, str(REPO / ".agents/skills/build-up-shorts/kit"))
    import props
    html = html.replace("__PROPS__", props.script(["chair_A", "lamp_table"]))

Put __PROPS__ in scene_template.html inside the module script, after the three.js import.
"""
import base64
import json
import pathlib

KIT = pathlib.Path(__file__).resolve().parent
MODELS = KIT.parents[3] / "assets/models"
THREE_VERSION = "0.184.0"  # keep in step with the scene's own three.js import
LOADER = f"https://cdn.jsdelivr.net/npm/three@{THREE_VERSION}/examples/jsm/loaders/GLTFLoader.js/+esm"


def available():
    return {f.stem: f for f in sorted(MODELS.glob("*/*.gltf"))}


def _inline(path):
    """A .gltf with its buffers and textures embedded, so the scene needs no extra files."""
    gltf = json.loads(path.read_text())
    for key, mime in (("buffers", "application/octet-stream"), ("images", "image/png")):
        for item in gltf.get(key, []):
            data = (path.parent / item["uri"]).read_bytes()
            item["uri"] = f"data:{mime};base64," + base64.b64encode(data).decode()
    return json.dumps(gltf)


def script(names):
    found = available()
    missing = [n for n in names if n not in found]
    if missing:
        raise SystemExit(f"props not in kit: {', '.join(missing)}. Available: {', '.join(found)}")
    models = json.dumps({n: _inline(found[n]) for n in names})
    return f'const {{ GLTFLoader }} = await import("{LOADER}");\nconst MODELS = {models};\n' + (KIT / "props.js").read_text()
