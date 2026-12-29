"""Smallest production on the shared engine, with a made-up transcript and no audio.

python3 build.py <out-folder>   writes <out-folder>/video/preview.html
"""
import json
import pathlib
import shutil
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent.parent / "kit/engine"))
import engine  # noqa: E402

out = pathlib.Path(sys.argv[1]).resolve()
(out / "video/assets").mkdir(parents=True, exist_ok=True)
shutil.copy(HERE / "scene.js", out / "scene.js")
line = "start with a desk then add a lamp then add some books then pull up a chair"
words = [{"text": w, "start": i * .5, "end": i * .5 + .45} for i, w in enumerate(line.split())]
(out / "video/assets/transcript.json").write_text(json.dumps(words))

engine.build(out,
             anchors={"start": "start with", "lamp": "a lamp", "books": "some books", "chair": "a chair"},
             props=["table_medium_long", "chair_A", "lamp_table", "book_set"],
             argv=["--preview"])
