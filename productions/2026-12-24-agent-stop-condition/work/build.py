"""Why does your AI agent need a stop condition? HyperFrames build.
python build.py [RW RH]   (needs video/assets/transcript.json + voiceover.wav)
The page head, toon materials, outlines and builders are sliced from the previous
episode's template; the world, camera and overlays live in scene_body.js.
"""
import json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
VID = os.path.join(HERE, "video"); A = os.path.join(VID, "assets"); COMP = os.path.join(VID, "compositions")
PREV = os.path.join(HERE, "..", "..", "2026-12-24-nvidia-gpu-price", "work")
ENGINE = os.path.join(HERE, "..", "..", "..", "assets", "engine")
for d in (COMP, os.path.join(A, "sfx"), os.path.join(A, "music")): os.makedirs(d, exist_ok=True)
for f in ("hyperframes.json", "package.json"):
    if not os.path.exists(os.path.join(VID, f)): shutil.copy(os.path.join(ENGINE, f), VID)
for sub in ("sfx", "music"):
    src = os.path.join(PREV, "video", "assets", sub)
    for f in os.listdir(src):
        if not os.path.exists(os.path.join(A, sub, f)): shutil.copy(os.path.join(src, f), os.path.join(A, sub, f))

W, H = 1080, 1920
RW, RH = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (810, 1440)

def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower())
d = json.load(open(os.path.join(A, "transcript.json"), encoding="utf-8"))
WORDS = [dict(text=w["text"], start=float(w["start"]), end=float(w["end"])) for w in (d["words"] if isinstance(d, dict) else d) if norm(w["text"])]
# speech-to-text slips, fixed for the captions and the anchors
FIX = {"handed": "hand it", "view": "few", "ai1": "AI one"}
for w in WORDS:
    for bad, good in FIX.items():
        if norm(w["text"]) == bad: w["text"] = re.sub(r"^[^.,!?]+", good, w["text"])
NW = [norm(w["text"]) for w in WORDS]
def find(ph, after=0.0):
    toks = [norm(x) for x in ph.split() if norm(x)]
    for i in range(len(NW)):
        if WORDS[i]["start"] >= after and NW[i:i + len(toks)] == toks: return i
    return None
END = round(WORDS[-1]["end"] + 1.6, 3)

# key -> phrase, in spoken order; each is searched after the one before it
P = dict(agent="already have", once="writes the code", done="says done", walks="walks away", norun="does not even",
  never="never checked", sounded="sounded right", again="try again", readerr="read its own", loop="the loop",
  third="third try", itself="by itself", test="handit", green1="turns green", nametest="the test", trust="see green",
  mistake="big mistake", overnight="overnight", changed="changed the test", nothing="nothing works", caught="caught",
  rewrite="rewriting", proof="not proof", lock="lock the", second="second agent", never2="never grades",
  checker="the checker", have="now you have", writes="it writes", laptop="close your", until="until it", tries="it tries",
  no1="says no", neverrun="never run", stopway="no way", money="costs you", breaks="can break", morning="by morning",
  hundreds="hundreds", bill="your bill", files="rewritten files", limit="hard limit", five="tries then", quits="just quits",
  writes2="writes down", asks="asks you", stopc="stop condition", week="week later", lunch="eat lunch", month="within a month",
  few="first few", skim="you skim", approve="press approve", twist="the twist", better="better engineer",
  thinking="stop thinking", surrender="cognitive surrender", knows="finally knows", weeks="weeks ago", ifone="if you give",
  giveloop="give it a loop", last="last stop")
E, after, lost = {}, 0.0, []
for k, ph in P.items():
    i = find(ph, after)
    if i is None: lost.append(f"{k}: {ph!r} (after {after:.1f}s)"); continue
    E[k] = round(WORDS[i]["start"], 3); after = E[k] + 0.01
if lost:
    print(" ".join(f"{w['start']:.1f}:{w['text']}" for w in WORDS))
    raise SystemExit("not found:\n" + "\n".join(lost))
E["end"] = END

groups, cur = [], []
for k, w in enumerate(WORDS):
    cur.append(w); gap = WORDS[k+1]["start"] - w["end"] if k + 1 < len(WORDS) else 9
    if len(cur) >= 2 or re.search(r"[.?!,]$", w["text"]) or gap > 0.18: groups.append(cur); cur = []
if cur: groups.append(cur)
cap_html, cap_js = [], []
for gi, g in enumerate(groups):
    st = max(0.02, g[0]["start"] - 0.03); en = g[-1]["end"] + 0.12
    if gi + 1 < len(groups): en = min(en, groups[gi+1][0]["start"] - 0.02)
    en = max(en, st + 0.12)
    txt = " ".join(re.sub(r"[.,!?]+$", "", w["text"]) for w in g)
    cap_html.append(f'<div id="cap{gi}" class="cap" style="opacity:0">{txt}</div>')
    cap_js.append(f'tl.fromTo("#cap{gi}",{{opacity:0,scale:.86}},{{opacity:1,scale:1,duration:.08,ease:"back.out(2)"}},{st:.3f});'
                  f'tl.set("#cap{gi}",{{opacity:0,visibility:"hidden"}},{en:.3f});')
open(os.path.join(COMP, "captions.html"), "w", encoding="utf-8").write(f'''<template>
<style>
#croot {{ position:absolute; inset:0; }}
.cap {{ position:absolute; left:0; width:{W}px; top:1390px; padding:0 80px; box-sizing:border-box; text-align:center;
  font-family:'Nunito',sans-serif; font-weight:900; font-size:62px; line-height:1.1; color:#fff; letter-spacing:.2px;
  -webkit-text-stroke:11px #1d1a1f; paint-order:stroke fill; text-shadow:0 6px 0 rgba(29,26,31,.9); }}
</style>
<div id="croot" data-composition-id="captions" data-width="{W}" data-height="{H}" data-layout-allow-overlap>
{chr(10).join(cap_html)}
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(cap_js)}
window.__timelines["captions"] = tl;
</script>
</template>
''')

_dur = {}
def dur(f):
    if f not in _dur:
        _dur[f] = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout.strip() or 0)
    return _dur[f]
aud = []; missing = set()
def tr(name, start, d, vol, fin=0, fout=0, lane=None):
    src = "assets/" + (name if name.startswith(("voiceover", "music/")) else "sfx/" + name)
    p = os.path.join(VID, src)
    if not os.path.exists(p) or dur(p) <= 0: missing.add(name); return
    start = max(0, start); d = min(d, END - start, dur(p))
    if d <= 0.05: return
    n = len(aud) + 1
    x = (f' data-fade-in="{fin}"' if fin else "") + (f' data-fade-out="{fout}"' if fout else "")
    aud.append(f'<audio id="a{n}" class="clip" src="{src}" data-start="{start:.3f}" data-duration="{d:.3f}" data-track-index="{lane or 10 + n % 16}" data-volume="{vol}"{x}></audio>')

tr("voiceover.wav", 0, END, 1.0, lane=9)
tr("music/HoliznaCC0 - Atmosphere 4.mp3", 0, END, 0.07, fin=0.2, fout=2.0, lane=8)
POP, TICK, BAD, GOOD = "cute-pop-up-zip", "writing-pencil-tick", "notification-failure-thud", "notification-success-chime"
for key, sfx, vol, dd in [
    ("agent",POP,.4,.4), ("done",GOOD,.3,.7), ("norun",BAD,.45,.5), ("again","whoosh-fast-hard",.3,.8), ("readerr","notification-error-clear",.3,.6),
    ("loop",GOOD,.4,.7), ("itself",POP,.4,.4), ("test","props-box-open",.45,.5), ("green1",GOOD,.4,.7), ("nametest",POP,.4,.4),
    ("mistake",BAD,.55,.5), ("overnight","shimmer-medium-soft",.14,1.6), ("changed","digital-glitch-hit",.4,.6), ("nothing","glass-break-3",.3,.8),
    ("caught","notification-alert-clear",.35,.6), ("lock","mechanical-lock-heavy",.45,.9), ("second",POP,.4,.4), ("checker",GOOD,.4,.7),
    ("have",TICK,.4,.4), ("until","sting-minimal-short",.5,.9), ("no1",BAD,.4,.5), ("neverrun",BAD,.55,.5), ("money","cash-register-closing",.3,.8),
    ("breaks","cover-paper-tear-1",.35,.8), ("morning","whoosh-fast-hard",.35,.8), ("bill","cash-register-closing",.35,.8), ("files","cover-paper-tear-1",.4,.8),
    ("limit","mechanical-lock-heavy",.4,.9), ("five",TICK,.45,.4), ("quits","notification-error-clear",.35,.6), ("writes2","keyboard-typing-steady-short",.3,1.4),
    ("asks","notification-alert-clear",.4,.6), ("stopc",GOOD,.45,.7), ("week",TICK,.4,.4), ("lunch",GOOD,.3,.7), ("month",TICK,.4,.4),
    ("few",POP,.35,.4), ("approve",TICK,.45,.4), ("twist","sting-minimal-short",.35,.9), ("better",POP,.35,.4), ("surrender","digital-zap",.25,.5),
    ("knows",GOOD,.35,.7), ("weeks",BAD,.3,.5), ("last","shimmer-medium-soft",.16,1.8)]:
    tr(sfx + ".wav", E[key] - .05, dd, vol)

src = open(os.path.join(PREV, "scene_template.html"), encoding="utf-8").read()
head = src.split("// ================= THE PRICE")[0]
html = head + open(os.path.join(HERE, "scene_body.js"), encoding="utf-8").read()
open(os.path.join(HERE, "scene_template.html"), "w", encoding="utf-8").write(html)
html = html.replace("__END__", f"{END:.3f}").replace("__DATA__", json.dumps(dict(E=E, end=END))).replace("__AUDIO__", "\n".join(aud)).replace("__RW__", str(RW)).replace("__RH__", str(RH))
# the scene script is bundled so it can use the shared models in assets/toon3d
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "assets", "toon3d"))
import bundle
m = re.search(r'<script type="module">\n(.*?)</script>', html, re.S)
body = re.sub(r'^import \* as THREE from "[^"]+";\n', "", m.group(1), flags=re.M)
entry = os.path.join(HERE, "scene.entry.js")
open(entry, "w", encoding="utf-8").write(
    'import * as THREE from "three";\nimport { loadModels, build } from "@toon3d/core/load.js";\n'
    'import { redraw } from "@toon3d/core/util.js";\nimport logoUrl from "@toon3d/core/logo-light.svg";\n'
    '(async () => {\nawait loadModels();\nconst logo = new Image(); logo.src = logoUrl; await logo.decode();\n'
    + body.replace("function redraw(", "function redrawBoard(").replace("redraw(tex, s)", "redrawBoard(tex, s)") + "\n})();\n")
bundle.bundle(entry, os.path.join(A, "scene.js"))
html = html[:m.start()] + '<script src="assets/scene.js"></script>' + html[m.end():]
html = html.replace("</head>", "<style>.lab { font-size:64px !important; } .lab.big { font-size:80px !important; } "
    ".lab.big small { font-size:46px !important; } .pill { font-size:50px !important; }</style>\n</head>")
open(os.path.join(VID, "index.html"), "w", encoding="utf-8").write(html)
print(f"built {END:.1f}s, {len(groups)} caption groups, {len(aud)} audio clips, 3D {RW}x{RH}")
if missing: print("MISSING SFX:", sorted(missing))
