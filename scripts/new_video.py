#!/usr/bin/env python3
"""Start a new video on the shared engine.

usage: python3 scripts/new_video.py <slug> [--date YYYY-MM-DD]
Creates productions/<date>-<slug>/ with narration.md, work/scene.js, work/build.py and the HyperFrames project.
"""
import argparse
import datetime
import pathlib
import re
import shutil

REPO = pathlib.Path(__file__).resolve().parent.parent

NARRATION = """# {title}

## Caption (seed for ig-caption)

## Voice style
Calm storyteller.

## Narration
Start with a desk. Then add a folder.

Ending prompt: Which would you add? A lock / A server
"""

BUILD = '''"""python3 build.py [--draft] [--preview]   (needs video/assets/transcript.json and voiceover.wav)"""
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / ".agents").is_dir())
sys.path.insert(0, str(REPO / ".agents/skills/build-up-shorts/kit/engine"))
import engine  # noqa: E402

engine.build(HERE,
             anchors={"start": "start with", "folder": "a folder"},   # name -> phrase in the voiceover
             props=["table_medium_long"],                             # from assets/models
             sfx=[("pop.mp3", "folder", 0, .5)])                      # file in video/assets/sfx, anchor, offset, volume
'''

SCENE = """// Only what belongs to this video: the set, the props, the shots and the overlays.
stage("day");
const prop = createProps({ gradientMap: GM, parent: scene });
const desk = await prop("table_medium_long"), top = desk.userData.size.y;
const folder = make.folder({ y: top });
const room = new THREE.Group(); scene.add(room); room.add(desk, folder);

cam(0, shot("wide", room));
pushIn(E.folder - .3, folder);

O(mk("ONE DESK", "green"), E.start, E.folder - .4, FX(540, 360));
O(lab("FOLDER", "yel"), E.folder, D.end, above(folder));

run(t => pop(folder, t, E.folder));
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    a = ap.parse_args()
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", a.slug):
        raise SystemExit("slug: lower-case words joined with hyphens")
    out = REPO / "productions" / f"{a.date}-{a.slug}"
    if out.exists():
        raise SystemExit(f"{out} already exists")
    video = out / "work/video"
    (video / "assets/sfx").mkdir(parents=True)
    (out / "narration.md").write_text(NARRATION.format(title=a.slug.replace("-", " ").capitalize()), encoding="utf-8")
    (out / "work/build.py").write_text(BUILD, encoding="utf-8")
    (out / "work/scene.js").write_text(SCENE, encoding="utf-8")
    for name in ("hyperframes.json", "package.json"):
        shutil.copy(REPO / "assets/engine" / name, video / name)
    print(out.relative_to(REPO))


if __name__ == "__main__":
    main()
