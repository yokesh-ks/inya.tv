"""python _kit/verify.py <work dir>: show where the transcript differs from the script."""
import difflib, json, re, sys

w = sys.argv[1]
norm = lambda s: [x for x in re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ").replace("\n", " ")).split()]
script = norm(open(f"{w}/voice/paragraphs.txt").read())
d = json.load(open(f"{w}/video/assets/transcript.json"))
heard = norm(" ".join(x["text"] for x in (d["words"] if isinstance(d, dict) else d)))
for op, a, b, c, e in difflib.SequenceMatcher(None, script, heard, autojunk=False).get_opcodes():
    if op != "equal":
        print(f"{op}: script={' '.join(script[max(0,a-3):b+2])!r} heard={' '.join(heard[max(0,c-3):e+2])!r}")
