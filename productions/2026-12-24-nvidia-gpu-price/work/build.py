"""Why does an Nvidia GPU cost so much more than it costs to make? HyperFrames build.
python build.py [RW RH]   (needs video/assets/transcript.json + voiceover.wav)
The page head, toon materials, outlines and builders are sliced from the previous
episode's template; the world, camera and overlays live in scene_body.js.
"""
import json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
VID = os.path.join(HERE, "video"); A = os.path.join(VID, "assets"); COMP = os.path.join(VID, "compositions")
PREV = os.path.join(HERE, "..", "..", "2026-12-24-data-center-water", "work")
OLDER = os.path.join(HERE, "..", "..", "2026-12-23-ai-agent-full-access", "work")
ENGINE = os.path.join(HERE, "..", "..", "..", "assets", "engine")
for d in (COMP, os.path.join(A, "sfx"), os.path.join(A, "music")): os.makedirs(d, exist_ok=True)
for f in ("hyperframes.json", "package.json"):
    if not os.path.exists(os.path.join(VID, f)): shutil.copy(os.path.join(ENGINE, f), VID)
for base in (PREV, OLDER):
    for sub in ("sfx", "music"):
        src = os.path.join(base, "video", "assets", sub)
        for f in os.listdir(src):
            if not os.path.exists(os.path.join(A, sub, f)): shutil.copy(os.path.join(src, f), os.path.join(A, sub, f))

W, H = 1080, 1920
RW, RH = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (810, 1440)

def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower())
d = json.load(open(os.path.join(A, "transcript.json"), encoding="utf-8"))
WORDS = [dict(text=w["text"], start=float(w["start"]), end=float(w["end"])) for w in (d["words"] if isinstance(d, dict) else d) if norm(w["text"])]
# speech-to-text slips, fixed for the captions and the anchors
FIX = {}
for w in WORDS:
    for bad, good in FIX.items():
        if norm(w["text"]) == bad: w["text"] = re.sub(r"^[^.,!?]+", good, w["text"])
NW = [norm(w["text"]) for w in WORDS]
def find(ph, after=0.0):
    toks = [norm(x) for x in ph.split() if norm(x)]
    for i in range(len(NW)):
        if WORDS[i]["start"] >= after and NW[i:i + len(toks)] == toks: return i
    raise SystemExit("not found: " + ph)
def at(ph, after=0.0): return round(WORDS[find(ph, after)]["start"], 3)
END = round(WORDS[-1]["end"] + 1.6, 3)

P = dict(square="tiny square", barely="barely", nowhere="nowhere", stack="so you stack", fastmem="fast memory",
  memcost="by one estimate", silicon900="the silicon square", pieces="but the pieces", base="side by side",
  wires="full of wires", packaging="advanced packaging", fewfac="very few", mistake="big mistake", onebad="one bad",
  waste="that waste", addlast="add the last", costs6400="costs about 6400", haveall="now you have", until="until you",
  sells="it sells", fivetimes="that is about", allprofit="so you think", wrong="wrong", design="someone has",
  research="in just three", chipisnt="and the chip", cuda="called", years="for about", ontop="people have",
  tryother="one day", rewrite="suddenly", lockin="thats the lockin", queue="so everyone", factories="and the factories",
  short="when supply", lastq="last quarter", cents75="75 cents", running="after research", cents56="56 cents",
  rent="so many", byhour="they rent", biggest="and the biggest", own="started designing", begins="each one",
  tiny2="with a tiny")
E = {k: at(v) for k, v in P.items()}
E["tiny2"] = at("with a tiny", 90); E["end"] = END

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
tr("music/HoliznaCC0 - Atmosphere 4.mp3", 0, END, 0.07, fin=1.5, fout=2.0, lane=8)
POP, TICK, BAD, GOOD = "cute-pop-up-zip", "writing-pencil-tick", "notification-failure-thud", "notification-success-chime"
for key, sfx, vol, dd in [
    ("square",POP,.4,.4), ("barely","notification-error-clear",.35,.6), ("stack","props-box-open",.45,.5), ("fastmem",GOOD,.35,.7),
    ("memcost","cash-register-closing",.3,.8), ("silicon900",POP,.4,.4), ("base","mechanical-lock-heavy",.4,.9), ("wires","digital-zap",.3,.5),
    ("packaging",GOOD,.35,.7), ("mistake",BAD,.55,.5), ("onebad","glass-break-3",.3,.8), ("waste","cash-register-closing",.3,.8),
    ("addlast",TICK,.4,.4), ("costs6400","cash-register-closing",.35,.8), ("haveall",TICK,.4,.4), ("until","sting-minimal-short",.5,.9),
    ("sells","whoosh-fast-hard",.45,.8), ("fivetimes","notification-alert-clear",.4,.6), ("wrong",BAD,.55,.5), ("design",POP,.4,.4),
    ("research","cash-register-closing",.3,.8), ("cuda",GOOD,.4,.7), ("years",TICK,.4,.4), ("ontop","keyboard-typing-steady-short",.3,1.4),
    ("tryother",POP,.4,.4), ("rewrite","digital-glitch-hit",.4,.6), ("lockin","mechanical-lock-heavy",.45,.9), ("queue",POP,.4,.4),
    ("factories","notification-error-clear",.35,.6), ("short","digital-zap",.3,.5), ("lastq","shimmer-medium-soft",.14,1.6),
    ("cents75",TICK,.45,.4), ("running",POP,.4,.4), ("cents56",GOOD,.4,.7), ("rent","props-box-open",.45,.5),
    ("byhour","cash-register-closing",.3,.8), ("biggest","whoosh-fast-hard",.35,.8), ("own",POP,.45,.4), ("tiny2","shimmer-medium-soft",.16,1.8)]:
    tr(sfx + ".wav", E[key] - .05, dd, vol)

src = open(os.path.join(PREV, "scene_template.html"), encoding="utf-8").read()
head = src.split("// ================= DATA CENTRE")[0]
html = head + open(os.path.join(HERE, "scene_body.js"), encoding="utf-8").read()
open(os.path.join(HERE, "scene_template.html"), "w", encoding="utf-8").write(html)
html = html.replace("__END__", f"{END:.3f}").replace("__DATA__", json.dumps(dict(E=E, end=END))).replace("__AUDIO__", "\n".join(aud)).replace("__RW__", str(RW)).replace("__RH__", str(RH))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "assets", "toon3d"))
import bundle
html = bundle.page(html, HERE)
open(os.path.join(VID, "index.html"), "w", encoding="utf-8").write(html)
print(f"built {END:.1f}s, {len(groups)} caption groups, {len(aud)} audio clips, 3D {RW}x{RH}")
if missing: print("MISSING SFX:", sorted(missing))
