"""python _kit/build.py <work dir> [RW RH]  (needs spec.json, scene.js, video/assets)"""
import json, os, re, shutil, subprocess, sys

HERE = os.path.abspath(sys.argv[1])
KIT = os.path.dirname(os.path.abspath(__file__))
SPEC = json.load(open(os.path.join(HERE, "spec.json")))
VID = os.path.join(HERE, "video"); A = os.path.join(VID, "assets"); COMP = os.path.join(VID, "compositions")
PREV = os.path.join(HERE, "..", "..", "2026-12-24-agent-stop-condition", "work")
ENGINE = os.path.join(HERE, "..", "..", "..", "assets", "engine")
for d in (COMP, os.path.join(A, "sfx"), os.path.join(A, "music")): os.makedirs(d, exist_ok=True)
for f in ("hyperframes.json", "package.json"):
    if not os.path.exists(os.path.join(VID, f)): shutil.copy(os.path.join(ENGINE, f), VID)
for sub in ("sfx", "music"):
    src = os.path.join(PREV, "video", "assets", sub)
    for f in os.listdir(src):
        if not os.path.exists(os.path.join(A, sub, f)): shutil.copy(os.path.join(src, f), os.path.join(A, sub, f))

W, H = 1080, 1920
RW, RH = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (810, 1440)

def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower())
d = json.load(open(os.path.join(A, "transcript.json"), encoding="utf-8"))
WORDS = [dict(text=w["text"], start=float(w["start"]), end=float(w["end"])) for w in (d["words"] if isinstance(d, dict) else d) if norm(w["text"])]
NW = [norm(w["text"]) for w in WORDS]
def find(ph, after=0.0):
    toks = [norm(x) for x in ph.split() if norm(x)]
    for i in range(len(NW)):
        if WORDS[i]["start"] >= after and NW[i:i + len(toks)] == toks: return i
    return None
for w in WORDS:
    bare = w["text"].strip(".,!?")
    if bare in SPEC.get("fix", {}): w["text"] = w["text"].replace(bare, SPEC["fix"][bare])
NW = [norm(w["text"]) for w in WORDS]
END = round(WORDS[-1]["end"] + 1.6, 3)

E, after, lost = {}, 0.0, []
for k, ph in SPEC["anchors"]:
    i = find(ph, after)
    if i is None: lost.append(f"{k}: {ph!r} (after {after:.1f}s)"); continue
    E[k] = round(WORDS[i]["start"], 3); after = E[k] + 0.01
if lost:
    print(" ".join(f"{w['start']:.1f}:{w['text']}" for w in WORDS))
    raise SystemExit("not found:\n" + "\n".join(lost))
E["end"] = END
missing = sorted(set(re.findall(r"\bE\.([a-zA-Z_]\w*)", open(os.path.join(HERE, "scene.js")).read())) - set(E))
if missing: raise SystemExit(f"scene.js uses anchors that spec.json does not define: {missing}")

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
SFX = dict(pop=("cute-pop-up-zip", .4, .4), tick=("writing-pencil-tick", .4, .4), bad=("notification-failure-thud", .5, .5), good=("notification-success-chime", .35, .7),
    whoosh=("whoosh-fast-hard", .22, .8), lock=("mechanical-lock-heavy", .35, .7), glitch=("digital-glitch-hit", .45, .8), box=("props-box-open", .45, .7), zap=("digital-zap", .3, .5),
    alert=("notification-alert-clear", .35, .6), error=("notification-error-clear", .45, .8), sting=("sting-minimal-short", .5, .9), type=("keyboard-typing-steady-short", .2, 1.2),
    cash=("cash-register-closing", .3, .9), shimmer=("shimmer-medium-soft", .18, 1.8), paper=("cover-paper-tear-1", .4, .7), glass=("glass-break-3", .35, .8))
for key, kind in SPEC["sfx"]:
    sfx, vol, dd = SFX[kind]; tr(sfx + ".wav", E[key] - .05, dd, vol)

tpl = open(os.path.join(PREV, "scene_template.html"), encoding="utf-8").read()
read = lambda p: open(p, encoding="utf-8").read()
html = tpl.split("// ================= THE STOP")[0] + read(os.path.join(KIT, "kit_a.js")) + read(os.path.join(HERE, "scene.js")) + read(os.path.join(KIT, "kit_b.js"))
html = html.replace("__END__", f"{END:.3f}").replace("__DATA__", json.dumps(dict(E=E, end=END))).replace("__AUDIO__", "\n".join(aud)).replace("__RW__", str(RW)).replace("__RH__", str(RH))
sys.path.insert(0, os.path.join(KIT, "..", "..", "assets", "toon3d"))
import bundle
html = bundle.page(html, HERE)
open(os.path.join(VID, "index.html"), "w", encoding="utf-8").write(html)
print(f"built {END:.1f}s, {len(groups)} caption groups, {len(aud)} audio clips, 3D {RW}x{RH}")
if missing: print("MISSING SFX:", sorted(missing))
