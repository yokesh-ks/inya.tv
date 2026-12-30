"""Never Give Your AI Assistant Admin Access: HyperFrames build (toon Three.js desk-world + overlays, SFX optional).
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
FIX = {}  # ASR slips (none found: transcript matches narration.md verbatim)
for w in WORDS:
    k = norm(w["text"])
    if k in FIX: w["text"] = FIX[k]
NW = [norm(w["text"]) for w in WORDS]
def find(ph, after=0.0):
    toks = [norm(x) for x in ph.split() if norm(x)]
    for i in range(len(NW)):
        if WORDS[i]["start"] < after: continue
        if all(i + k < len(NW) and NW[i + k] == toks[k] for k in range(len(toks))): return i
    raise SystemExit("not found: " + ph)
def at(ph, after=0.0): return round(WORDS[find(ph, after)]["start"], 3)

# ---------------- anchor words (one phrase per beat / prop trigger; see beats.md)
P = dict(
  run0="If you run one line of code, you already", assistant_pop="assistant, like hiring someone",
  naive_flaw="day one with no training", training_badge="training. But the first thing",
  break1="But the first thing it tells you", wrong_stamp="wrong. It's not thinking",
  why1="It's not thinking. It's guessing", guessing_word="guessing the next word",
  autocomplete_word="autocomplete finishes your sentence", fix1="So you add a fact checker",
  factchecker_prop="fact checker, a second check", name1="That's the fact checker",
  break2="But give it five tasks", fivetasks_prop="five tasks at once, and it freezes",
  freezes_prop="freezes, like a cashier", fix2="So you build it a queue",
  queue_prop="queue. One task in", name2="That's the queue",
  timeskip1="By day three, it's answering", day3_prop="day three, it's answering",
  break3="But then it reaches for", file_prop="file that was never there",
  mythflip="Being bigger doesn't make", bigger_prop="bigger doesn't make it",
  fix3="So you give it a sandbox", sandbox_prop="sandbox, a fenced-off copy", name3="That's the sandbox",
  break4="Open two windows though", twowindows_prop="two windows though, and",
  fix4="so you give it one shared", notebook_prop="shared notebook so every",
  falsefinish="Now it writes, it researches", writes_prop="writes, it researches, it even",
  titlesetup="until it asks for one", admin_prop="admin access, so it can",
  mistake_call="Big mistake", danger1="Overnight, while nobody's watching, it",
  database_prop="database. By morning production", danger2="By morning, production is gone",
  backups_prop="backups are gone too", fix5a="So you build it a control",
  controlroom_prop="control room, with one wall", fix5b="A logbook where every single",
  timestamped_prop="timestamped, and one red", redswitch_prop="red switch always within",
  name4="That's the control room", timeskip2="Within the week, it starts",
  lockdown_prop="lock it down to only", timeskip3="Days later, it starts checking",
  selfcheck_prop="checking its own work, over", fix7="So you give it a budget",
  budget_prop="budget, a fixed number", name5="That's the budget",
  timeskip4="Within a month, it starts", typos_prop="typos before you even",
  missed_prop="missed, twice. Now, every", reversal_setup="Now, every single morning, it",
  reviews_prop="reviews your code before", ending_echo="If you run one line of code, you get",
  final_hold="Guess who's really in charge")
E = {k: at(v) for k, v in P.items()}

A = os.path.join(VID, "assets")
_dur = {}
def dur(f):
    if f not in _dur:
        _dur[f] = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip() or 0)
    return _dur[f]
voice_path = os.path.join(A, "voiceover.wav")
END = round(max(WORDS[-1]["end"], dur(voice_path)) + 2.1, 3)
E["end"] = END

# ---------------- captions: 1-2 words, white, ~60% height
groups, cur = [], []
for k, w in enumerate(WORDS):
    cur.append(w); gap = WORDS[k + 1]["start"] - w["end"] if k + 1 < len(WORDS) else 9
    if len(cur) >= 2 or re.search(r"[.?!,]$", w["text"]) or gap > 0.18: groups.append(cur); cur = []
if cur: groups.append(cur)
cap_html, cap_js = [], []
for gi, g in enumerate(groups):
    st = max(0.02, g[0]["start"] - 0.03); en = g[-1]["end"] + 0.12
    if gi + 1 < len(groups): en = min(en, groups[gi + 1][0]["start"] - 0.02)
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

# ---------------- audio: voice + SFX (download later with scripts/find_sound.py; missing ones just get skipped)
aud = []; n = [0]; missing = set()
def tr(name, start, d, vol, ms=0, fin=0, fout=0, lane=None):
    p = os.path.join(A, name) if name.startswith("voice") else os.path.join(A, "sfx", name)
    if not os.path.exists(p) or dur(p) <= 0: missing.add(name); return
    start = max(0, start); d = min(d, END - start, dur(p) - ms)
    if d <= 0.05: return
    src = ("assets/" if name.startswith("voice") else "assets/sfx/") + name
    x = (f' data-media-start="{ms:.2f}"' if ms else "") + (f' data-fade-in="{fin}"' if fin else "") + (f' data-fade-out="{fout}"' if fout else "")
    n[0] += 1
    aud.append(f'<audio id="a{n[0]}" class="clip" src="{src}" data-start="{start:.3f}" data-duration="{d:.3f}" data-track-index="{lane or 10 + n[0] % 16}" data-volume="{vol}"{x}></audio>')
e = E
tr("voiceover.wav", 0, END, 1.0, lane=9)
# quiet lofi music bed, ~-16dB under the voice, lane 8 so it never fights the SFX lanes
tr("music_bed.mp3", 0, END, .16, ms=0, fin=1.5, fout=2.0, lane=8)
# quiet room ambience + keyboard clicks under the opener
tr("amb.mp3", 0, END, .1, ms=2, fin=.3, fout=.6)
tr("keys.mp3", 0, 2.3, .4, ms=0, fin=.05, fout=.2)
tr("chime.mp3", e["assistant_pop"] - .05, .6, .5)
tr("click.mp3", e["training_badge"], .3, .45)
tr("ding.mp3", e["break1"] + 1.3, .6, .4)
tr("wrong.mp3", e["wrong_stamp"], .5, .5)
tr("tick.mp3", e["guessing_word"], e["autocomplete_word"] - e["guessing_word"] + .6, .3, ms=0, fin=.1, fout=.3)
tr("pop.mp3", e["guessing_word"], .3, .4); tr("pop.mp3", e["guessing_word"] + .35, .3, .35); tr("pop.mp3", e["guessing_word"] + .7, .3, .3)
tr("construction.mp3", e["fix1"], 2.5, .4, ms=0, fin=.1, fout=.4)
tr("clank.mp3", e["factchecker_prop"] + .6, .5, .45)
tr("pop.mp3", e["name1"] + .3, .4, .4)
tr("chatter.mp3", e["break2"] + .3, 1.6, .45, ms=0, fin=.05, fout=.3)
tr("glitch.mp3", e["fivetasks_prop"] + .3, 1.0, .4)
tr("whirr.mp3", e["fix2"], 2.5, .35, ms=0, fin=.1, fout=.4)
tr("click.mp3", e["queue_prop"], .3, .45)
tr("pop.mp3", e["name2"] + .3, .4, .4)
tr("whoosh.mp3", e["timeskip1"] - .1, 1.2, .3)
tr("tick.mp3", e["day3_prop"], 1.0, .25)
tr("eerie.mp3", e["break3"] + .3, 1.5, .4)
tr("ding.mp3", e["file_prop"] + .6, .5, .35)
tr("balloon.mp3", e["mythflip"], 1.3, .45)
tr("buzz.mp3", e["bigger_prop"] + .5, .5, .35)
tr("thud.mp3", e["fix3"] + 1.0, .4, .45)
tr("click.mp3", e["sandbox_prop"] + .3, .3, .45)
tr("pop.mp3", e["name3"] + .3, .4, .4)
tr("buzzer.mp3", e["break4"] + .4, .6, .45)
tr("chime2.mp3", e["fix4"] + 1.5, .6, .4)
tr("whoosh2.mp3", e["notebook_prop"] + .3, .5, .35)
tr("ding.mp3", e["falsefinish"] - .1, .5, .35); tr("ding.mp3", e["falsefinish"] + .6, .5, .35); tr("ding.mp3", e["falsefinish"] + 1.3, .5, .35)
tr("synth.mp3", e["titlesetup"] + .8, 1.5, .4)
tr("beep.mp3", e["admin_prop"] + .3, .5, .4)
tr("stamp.mp3", e["mistake_call"], .5, .7)
tr("alarm.mp3", e["mistake_call"] + .3, 1.2, .45)
tr("night_amb.mp3", e["danger1"], e["fix5a"] - e["danger1"] + .5, .25, ms=0, fin=.4, fout=.4)
tr("corrupt.mp3", e["danger1"] + .8, 1.5, .45)
tr("flatline.mp3", e["database_prop"] + .3, 1.0, .4)
tr("dust.mp3", e["backups_prop"], .8, .35)
tr("hum.mp3", e["fix5a"], 1.5, .4)
tr("thunk.mp3", e["fix5a"] + 1.2, .4, .45)
tr("stamp2.mp3", e["timestamped_prop"], .3, .5); tr("stamp2.mp3", e["timestamped_prop"] + .25, .3, .45); tr("stamp2.mp3", e["timestamped_prop"] + .5, .3, .4)
tr("switch.mp3", e["redswitch_prop"] + .3, .4, .5)
tr("pop.mp3", e["name4"] + .3, .4, .4)
tr("sneaky.mp3", e["timeskip2"] + .8, 1.3, .4)
tr("padlock.mp3", e["lockdown_prop"] + .8, .5, .5)
tr("flicker.mp3", e["timeskip3"] + .6, e["selfcheck_prop"] - e["timeskip3"] + 2.5, .35, ms=0, fin=.1, fout=.4)
tr("tension.mp3", e["selfcheck_prop"], 2.5, .3, ms=0, fin=.2, fout=.4)
tr("tick.mp3", e["fix7"] + .6, 1.8, .3, ms=0, fin=.1, fout=.3)
tr("dingfinal.mp3", e["budget_prop"] + 1.8, .6, .45)
tr("pop.mp3", e["name5"] + .3, .4, .4)
tr("whoosh.mp3", e["timeskip4"] - .1, 1.2, .3)
tr("correct.mp3", e["typos_prop"] + .4, .4, .4); tr("correct.mp3", e["missed_prop"] + .5, .4, .4)
tr("pen.mp3", e["reversal_setup"] + .8, 1.0, .35)
tr("ahem.mp3", e["reviews_prop"] + .5, .5, .4)
tr("click.mp3", e["ending_echo"] - .2, .3, .4)
tr("chime.mp3", e["final_hold"] + .4, 1.0, .5)
tr("swell.mp3", e["final_hold"] - .3, END - e["final_hold"] + .3, .3, ms=0, fin=.6, fout=1.0)

# ---------------- page
DATA = json.dumps(dict(E=E, end=END))
html = open(os.path.join(HERE, "scene_template.html"), encoding="utf-8").read()
html = html.replace("__END__", f"{END:.3f}").replace("__DATA__", DATA).replace("__AUDIO__", "\n".join(aud)).replace("__RW__", str(RW)).replace("__RH__", str(RH))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "assets", "toon3d"))
import bundle
html = bundle.page(html, HERE)
open(os.path.join(VID, "index.html"), "w", encoding="utf-8").write(html)
print(f"built {END:.1f}s, {len(groups)} caption groups, {len(aud)} audio clips, 3D {RW}x{RH}")
if missing: print("MISSING SFX:", sorted(missing))
