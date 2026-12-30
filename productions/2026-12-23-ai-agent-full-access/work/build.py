"""Never give your AI agent full access on day one: HyperFrames build (toon Three.js
world + overlays + CC0 SFX + a quiet CC0 music bed). Reversed build-up: full access
-> breach -> strip 6 permissions down to 5 fixes -> least privilege.
python build.py [RW RH]   (needs video/assets/transcript.json + voiceover.wav)
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
VID = os.path.join(HERE, "video"); COMP = os.path.join(VID, "compositions"); os.makedirs(COMP, exist_ok=True)
W, H = 1080, 1920
RW, RH = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (810, 1440)

def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower().replace("'", "'"))
d = json.load(open(os.path.join(VID, "assets", "transcript.json"), encoding="utf-8"))
WORDS = [dict(text=w["text"], start=float(w["start"]), end=float(w["end"])) for w in (d["words"] if isinstance(d, dict) else d) if norm(w["text"])]
NW = [norm(w["text"]) for w in WORDS]
def find(ph, after=0.0):
    toks = [norm(x) for x in ph.split() if norm(x)]
    for i in range(len(NW)):
        if WORDS[i]["start"] < after: continue
        if all(i + k < len(NW) and NW[i + k] == toks[k] for k in range(len(toks))): return i
    raise SystemExit("not found: " + ph)
def at(ph, after=0.0): return round(WORDS[find(ph, after)]["start"], 3)
def endat(ph, after=0.0):
    i = find(ph, after); toks = [norm(x) for x in ph.split() if norm(x)]
    return round(WORDS[i + len(toks) - 1]["end"], 3)
# the outro card (thanks / like and share) runs for the last 3 s, after the closing card has had 1.8 s
OUTRO = round(WORDS[-1]["end"] + 1.8, 3)
END = round(OUTRO + 3.0, 3)

# ---------------- beat anchors (one key per beat word/phrase, matches beats.md)
P = dict(
  install="install a new ai agent", check="check every box", full="full access day one",
  reads="already reads every file", machine="on your machine",
  but0="but it doesnt stop at reading", write="it can write code too",
  overnight="overnight", rewrites="it rewrites a file", nevertouch="you never asked it to touch",
  actjudg="agents act on their own judgment", withoutlimits="without limits",
  forgot="files you forgot existed", sofolder="so you give it a folder",
  oneproject="one project nothing else", sandbox="thats the sandbox",
  butshell="but the sandbox still has a shell", wrongmove="wrong move",
  deletes="deletes a table", database="from your live database",
  shelldoesnt="a shell doesnt know the difference", testprod="between a test folder and production",
  justruns="it just runs what its told", takeshell="so you take the shell away",
  noraw="no raw commands only approved actions", allowlist="thats the allow list",
  bigmistake="big mistake though", leftconnected="you left it connected to the internet",
  browseweb="an agent that can browse the web", readpage="whats on the page its browsing",
  hiddentell="and it cant always tell your instructions", textread="from text they just happen to read",
  weektwo="by week two", opensemail="it opens an email from a stranger",
  emailasks="the email asks it to install a browser extension", installsit="it installs it",
  hiddeninstr="thats a hidden instruction", buried="buried in content",
  neversupposed="it was never supposed to obey", agentcanttell="agents cant yet tell your orders",
  cutnetwork="so you cut network access down to one allowed site", firewall="thats the firewall",
  nowfolder="now it has a folder", shortlist="a shortlist of actions", onesite="and one site",
  everythingneed="everything it could possibly need", until="until it needs to pay for something",
  leftcard="youd left your card on file", convenience="for convenience",
  realagents="real agents have already done this", onegiven="one given a saved card",
  boughtgroceries="bought groceries nobody approved", stat31="charged with no warning",
  noconfirm="no confirmation screen", noasked="no one asked",
  oneunapproved="one unapproved purchase is a story", acrosspattern="its a pattern",
  removecard="so you remove the card", typedapproval="every payment now needs your typed approval",
  spendinggate="thats the spending gate", stillrem="still it remembers everything",
  oldpasswords="your old passwords pasted into chat months ago", sittingmem="sitting in its memory forever",
  wipemem="so you wipe its memory between tasks", thatsreset="thats the reset",
  onecred="one credential leaks anyway", fromtool="from a tool it was allowed to call",
  permthesis="permissions arent just what an agent can deal", theyrewhat="theyre what it can leak",
  daysafter="days after you forgot you gave it the key",
  swaptoken="so you swap every shared password for a scoped token",
  onetaskkey="one task one key one expiry", tokenvault="thats the token vault",
  bytheend="by the end your agent can read one folder", runfive="run five approved actions",
  reachone="reach one site", spendnothing="spend nothing without you",
  remembernoth="and remember nothing between jobs",
  lesspower="it has less power than the day you installed it",
  donemore="and its done more real work than it ever did with full access",
  thatsleast="thats least privilege", nottrust="not trust earned slowly",
  trustdesigned="trust designed to run out")
E = {k: at(v) for k, v in P.items()}
E["end"] = END
E["outro"] = OUTRO
E["reads_end"] = endat(P["reads"])
E["bytheend_end"] = endat(P["remembernoth"])

# ---------------- captions: 1-2 words, white, ~59% height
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
.cap {{ position:absolute; left:0; width:{W}px; top:1130px; padding:0 80px; box-sizing:border-box; text-align:center;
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

# ---------------- audio: voice + music bed + CC0 SFX
A = os.path.join(VID, "assets")
_dur = {}
def dur(f):
    if f not in _dur:
        _dur[f] = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout.strip() or 0)
    return _dur[f]
aud = []; n = [0]; missing = set()
def tr(name, start, d, vol, ms=0, fin=0, fout=0, lane=None):
    if name.startswith("voiceover"): p = os.path.join(A, name)
    elif name.startswith("music/"): p = os.path.join(A, name)
    else: p = os.path.join(A, "sfx", name)
    if not os.path.exists(p) or dur(p) <= 0: missing.add(name); return
    start = max(0, start); d = min(d, END - start, dur(p) - ms)
    if d <= 0.05: return
    if name.startswith("voiceover"): src = "assets/" + name
    elif name.startswith("music/"): src = "assets/" + name
    else: src = "assets/sfx/" + name
    x = (f' data-media-start="{ms:.2f}"' if ms else "") + (f' data-fade-in="{fin}"' if fin else "") + (f' data-fade-out="{fout}"' if fout else "")
    n[0] += 1
    aud.append(f'<audio id="a{n[0]}" class="clip" src="{src}" data-start="{start:.3f}" data-duration="{d:.3f}" data-track-index="{lane or 10 + n[0] % 16}" data-volume="{vol}"{x}></audio>')

e = E
tr("voiceover.wav", 0, END, 1.0, lane=9)
# music bed: HoliznaCC0 Atmosphere 4 -- the quieter, less melodically busy of the two CC0
# candidates, ~16dB under the voice (vol .07 sits well under narration at vol 1.0)
tr("music/HoliznaCC0 - Atmosphere 4.mp3", 0, END, 0.07, fin=2.0, fout=2.5, lane=8)

# outro card
tr("notification-alert-clear.wav", OUTRO + .05, .7, .3)
# beat 1 -- hook: avatar appears
tr("shimmer-medium-soft.wav", 0, 1.8, .18, fin=.1, fout=1.0)
tr("notification-alert-clear.wav", 0.25, .7, .4)
# beat 2 -- 6 board icons pulse left to right on "check every box"
for i in range(6):
    tr("writing-pencil-tick.wav", e["check"] + i * 0.42, .25, .4)
# beat 3 -- file badge reads every file
tr("cover-paper-tear-1.wav", e["reads"] + .25, .9, .4, fout=.2)
# beat 4 -- terminal pops, keyboard clack
tr("keyboard-typing-steady-short.wav", e["write"] - .1, 1.3, .45, fin=.05, fout=.2)
# beat 5 -- overnight mistake: error-blip + zap
tr("notification-error-clear.wav", e["overnight"] + .3, .7, .45)
tr("digital-zap.wav", e["rewrites"] + .1, .5, .4)
# beat 7 -- fix #1: sandbox drops in, thud + ding
tr("props-box-open.wav", e["sofolder"] + .9, .5, .5)
tr("notification-success-chime.wav", e["sandbox"] - .15, .6, .4)
# beat 8 -- name: THE SANDBOX
tr("cute-pop-up-zip.wav", e["sandbox"] + .15, .4, .5)
# beat 9 -- shell still there: ominous low hum
tr("shimmer-medium-soft.wav", e["butshell"], 1.4, .1, ms=.3, fin=.1, fout=.6)
# beat 10 -- wrong move: db rack cracks
tr("glass-break-3.wav", e["deletes"] - .1, .7, .55)
tr("notification-error-clear.wav", e["database"] - .3, .6, .45)
# beat 12 -- fix #2: terminal -> allowlist clipboard
tr("notification-failure-thud.wav", e["takeshell"] + 1.3, .4, .5)
tr("notification-success-chime.wav", e["noraw"] + .3, .6, .45)
# beat 13 -- name: THE ALLOWLIST
tr("cute-pop-up-zip.wav", e["allowlist"] + .15, .4, .5)
# beat 14 -- big mistake: left connected, globe pops in
tr("digital-zap.wav", e["bigmistake"], .5, .4)
tr("notification-alert-clear.wav", e["leftconnected"] + .3, .6, .4)
# beat 16 -- time skip: week 2
tr("writing-pencil-tick.wav", e["weektwo"] - .1, .6, .35)
# beat 17 -- breach: envelope + extension + glitch
tr("whoosh-fast-hard.wav", e["opensemail"] - .2, .8, .5)
tr("digital-glitch-hit.wav", e["installsit"], .7, .55)
# beat 19 -- fix #3: network cut to one site
tr("digital-zap.wav", e["cutnetwork"] + 1.4, .5, .45)
tr("notification-failure-thud.wav", e["firewall"] - .35, .4, .4)
# beat 20 -- name: THE FIREWALL + gate rises
tr("mechanical-lock-heavy.wav", e["firewall"] - .1, .9, .5)
tr("cute-pop-up-zip.wav", e["firewall"] + .15, .4, .5)
# beat 21 -- false finish: warm resolving tone
tr("shimmer-medium-soft.wav", e["nowfolder"] - .1, 2.4, .12, fin=.3, fout=.8)
# beat 22 -- title beat: hard push on card, sting
tr("sting-minimal-short.wav", e["until"] - .05, .9, .55)
# beat 24 -- grocery bag bought, cash register
tr("cash-register-closing.wav", e["boughtgroceries"] + .1, 1.1, .5)
# beat 25 -- $31 stat badge
tr("notification-alert-clear.wav", e["stat31"] - .1, .6, .45)
# beat 27 -- fix #4: card -> spending gate
tr("notification-failure-thud.wav", e["removecard"] + .8, .4, .5)
tr("notification-success-chime.wav", e["typedapproval"] + .3, .6, .45)
# beat 28 -- name: THE SPENDING GATE
tr("cute-pop-up-zip.wav", e["spendinggate"] + .15, .4, .5)
# beat 29 -- memory orb: eerie shimmer loop
tr("shimmer-medium-soft.wav", e["stillrem"] + .1, 2.6, .22, fin=.2, fout=.6)
# beat 30 -- fix #5 (unnamed): memory wipe flash + ding
tr("notification-success-chime.wav", e["wipemem"] + 1.1, .7, .45)
# beat 31 -- credential leak: shatter + error
tr("glass-break-3.wav", e["onecred"] + .1, .6, .5)
tr("notification-error-clear.wav", e["fromtool"] + .2, .5, .4)
# beat 33 -- fix #6: password chain -> token vault
tr("notification-failure-thud.wav", e["swaptoken"] + .9, .4, .5)
tr("mechanical-lock-heavy.wav", e["onetaskkey"] - .2, .8, .45)
# beat 34 -- tick-tick on the vault's countdown ring
tr("writing-pencil-tick.wav", e["onetaskkey"] + .1, .25, .4)
tr("writing-pencil-tick.wav", e["onetaskkey"] + .55, .25, .4)
# beat 35 -- name: THE TOKEN VAULT
tr("cute-pop-up-zip.wav", e["tokenvault"] + .15, .4, .5)
# beat 36/37 -- ending crane-up: warm pad swell, soft tick-up
tr("shimmer-medium-soft.wav", e["bytheend"] - .3, 3.0, .14, fin=.5, fout=1.0)
tr("writing-pencil-tick.wav", e["lesspower"] + 1.0, .4, .35)

# ---------------- page
DATA = json.dumps(dict(E=E, end=END))
# the 3D scene is React Three Fiber (r3f/) using the models in assets/toon3d
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "assets", "toon3d"))
import bundle
bundle.bundle(os.path.join(HERE, "r3f", "main.jsx"), os.path.join(A, "scene.js"))
html = open(os.path.join(HERE, "r3f", "shell.html"), encoding="utf-8").read()
html = html.replace("__END__", f"{END:.3f}").replace("__DATA__", DATA).replace("__AUDIO__", "\n".join(aud)).replace("__RW__", str(RW)).replace("__RH__", str(RH))
open(os.path.join(VID, "index.html"), "w", encoding="utf-8").write(html)
print(f"built {END:.1f}s, {len(groups)} caption groups, {len(aud)} audio clips, 3D {RW}x{RH}")
if missing: print("MISSING SFX:", sorted(missing))
