"""Why does a data center drink your town's water? HyperFrames build.
python build.py [RW RH]   (needs video/assets/transcript.json + voiceover.wav)
The page head, toon materials, outlines and builders are sliced from the previous
episode's template; the world, camera and overlays live in scene_body.js.
"""
import json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
VID = os.path.join(HERE, "video"); A = os.path.join(VID, "assets"); COMP = os.path.join(VID, "compositions")
PREV = os.path.join(HERE, "..", "..", "2026-12-23-ai-agent-full-access", "work")
ENGINE = os.path.join(HERE, "..", "..", "..", "assets", "engine")
for d in (COMP, os.path.join(A, "sfx"), os.path.join(A, "music")): os.makedirs(d, exist_ok=True)
for f in ("hyperframes.json", "package.json"):
    if not os.path.exists(os.path.join(VID, f)): shutil.copy(os.path.join(ENGINE, f), VID)
for sub, src in (("sfx", os.path.join(PREV, "video", "assets", "sfx")), ("music", os.path.join(PREV, "video", "assets", "music"))):
    for f in os.listdir(src):
        if not os.path.exists(os.path.join(A, sub, f)): shutil.copy(os.path.join(src, f), os.path.join(A, sub, f))

W, H = 1080, 1920
RW, RH = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (810, 1440)

def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower())
d = json.load(open(os.path.join(A, "transcript.json"), encoding="utf-8"))
WORDS = [dict(text=w["text"], start=float(w["start"]), end=float(w["end"])) for w in (d["words"] if isinstance(d, dict) else d) if norm(w["text"])]
NW = [norm(w["text"]) for w in WORDS]
def find(ph, after=0.0):
    toks = [norm(x) for x in ph.split() if norm(x)]
    for i in range(len(NW)):
        if WORDS[i]["start"] >= after and NW[i:i + len(toks)] == toks: return i
    raise SystemExit("not found: " + ph)
def at(ph, after=0.0): return round(WORDS[find(ph, after)]["start"], 3)
END = round(WORDS[-1]["end"] + 1.6, 3)

P = dict(datacenter="data center", cooking="cooking", chips="chips make", stops="stops them", fans="bolt on",
  coldair="making cold", mountain="mountain", cheaper="something cheaper", evaporate="water evaporate", sweat="sweat",
  towername="thats the cooling", floats="floats off", comesback="never comes back", firstsummer="first summer",
  summer="first summer", reusing="just keep", wrong="wrong", minerals="minerals", crustier="crustier", flush="flush",
  fresh="pour in", nowbuilding="now your building", allday="all day", everything="it has everything", until="until you",
  wherefrom="where the water", public="same public", tap="kitchen tap", pipeend="one big", onebig="one big",
  megawatts="megawatts", homes="2600", hot="weather turns", pushback="town pushes", arizona="arizona",
  nodrink="no drinking", looking="so you go looking", clean="you clean", reusename="thats water reuse",
  yearlater="a year later", hotter="hotter", sealed="sealed pipes", roundround="round and round",
  loopname="closed loop", solved="problem solved", another="another mistake", heatstill="heat is still",
  usetower="use a tower", dryfans="dump the heat", nocooling="no cooling", didit="you did it", oneday="one day",
  cord="follow the power", extra="extra electricity", boil="boil water", morewater="use more water",
  estimate="by one global", sixty="about 60", neverrid="never got rid", moved="you moved it")
E = {k: at(v) for k, v in P.items()}
E["plug2"] = at("plug in enough", 90)
E["end_tower"] = at("cooling tower", 99)
E["end_sewer"] = at("sewer pipe", 99)
E["end_plant"] = at("power plant", E["end_sewer"])
E["end_town"] = at("whole town", 99)
E["allbecause"] = at("all because", 99)
E["chipwarm"] = at("chip got", 99)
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
tr("music/HoliznaCC0 - Atmosphere 4.mp3", 0, END, 0.07, fin=1.5, fout=2.0, lane=8)
for key, sfx, vol, dd in [
    ("datacenter","cute-pop-up-zip",.4,.4), ("cooking","notification-alert-clear",.4,.7), ("stops","digital-glitch-hit",.4,.6),
    ("fans","whoosh-fast-hard",.4,.8), ("mountain","digital-zap",.4,.5), ("evaporate","props-box-open",.45,.5),
    ("towername","cute-pop-up-zip",.5,.4), ("floats","shimmer-medium-soft",.12,1.6), ("comesback","notification-error-clear",.35,.6),
    ("firstsummer","writing-pencil-tick",.4,.5), ("wrong","notification-failure-thud",.55,.5), ("minerals","cover-paper-tear-1",.35,.8),
    ("flush","whoosh-fast-hard",.3,.8), ("fresh","cute-pop-up-zip",.35,.4), ("nowbuilding","notification-success-chime",.35,.7),
    ("everything","writing-pencil-tick",.4,.4), ("until","sting-minimal-short",.5,.9), ("public","notification-error-clear",.4,.6),
    ("tap","notification-alert-clear",.35,.6), ("megawatts","cute-pop-up-zip",.45,.4), ("homes","shimmer-medium-soft",.16,2.0),
    ("hot","digital-zap",.3,.5), ("pushback","notification-alert-clear",.4,.6), ("nodrink","mechanical-lock-heavy",.4,.9),
    ("clean","props-box-open",.45,.5), ("reusename","notification-success-chime",.4,.7), ("yearlater","writing-pencil-tick",.4,.5),
    ("sealed","mechanical-lock-heavy",.4,.9), ("loopname","cute-pop-up-zip",.5,.4), ("solved","notification-success-chime",.35,.6),
    ("another","notification-failure-thud",.55,.5), ("heatstill","digital-glitch-hit",.3,.6), ("dryfans","whoosh-fast-hard",.4,.8),
    ("nocooling","notification-success-chime",.4,.7), ("cord","digital-zap",.4,.5), ("boil","digital-glitch-hit",.3,.6),
    ("sixty","sting-minimal-short",.45,.9), ("moved","notification-failure-thud",.4,.5), ("end_tower","cute-pop-up-zip",.3,.4),
    ("end_sewer","cute-pop-up-zip",.3,.4), ("end_plant","cute-pop-up-zip",.3,.4), ("end_town","cute-pop-up-zip",.3,.4),
    ("chipwarm","notification-alert-clear",.4,.6)]:
    tr(sfx + ".wav", E[key] - .05, dd, vol)

src = open(os.path.join(PREV, "scene_template.html"), encoding="utf-8").read()
head = src.split("// ---------- palette:")[0]
head = head.replace("#10141c", "#bfe6f5").replace('<div id="endcard"><div>LEAST PRIVILEGE</div></div>', "")
head = head.replace("scene.fog = new THREE.Fog(0x0b0d14, 6, 16);", "").replace("#world {", ".lab.red { max-width:640px !important; }\n.lab { font-size:58px !important; -webkit-text-stroke:12px #1d1a1f !important; }\n.lab.big { font-size:72px !important; } .lab.big small { font-size:40px !important; }\n.lab.wide { max-width:640px !important; } .pill { font-size:44px !important; } .chip { font-size:36px; }\n.badge { max-width:600px !important; } .badge b { font-size:70px !important; } .badge span { font-size:34px !important; }\n.card h4 { font-size:40px !important; } .row { font-size:44px !important; }\n#world {")
html = head + open(os.path.join(HERE, "scene_body.js"), encoding="utf-8").read()
open(os.path.join(HERE, "scene_template.html"), "w", encoding="utf-8").write(html)
html = html.replace("__END__", f"{END:.3f}").replace("__DATA__", json.dumps(dict(E=E, end=END))).replace("__AUDIO__", "\n".join(aud)).replace("__RW__", str(RW)).replace("__RH__", str(RH))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "assets", "toon3d"))
import bundle
html = bundle.page(html, HERE)
open(os.path.join(VID, "index.html"), "w", encoding="utf-8").write(html)
print(f"built {END:.1f}s, {len(groups)} caption groups, {len(aud)} audio clips, 3D {RW}x{RH}")
if missing: print("MISSING SFX:", sorted(missing))
