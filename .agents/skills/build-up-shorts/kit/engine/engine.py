"""Shared build step. A production keeps only scene.js (set, shots, overlays) and a short build.py:

    import pathlib, sys
    HERE = pathlib.Path(__file__).resolve().parent
    REPO = next(p for p in HERE.parents if (p / ".agents").is_dir())
    sys.path.insert(0, str(REPO / ".agents/skills/build-up-shorts/kit/engine"))
    import engine

    engine.build(HERE,
                 anchors={"start": "if your", "fix": "so you add"},   # name -> phrase in the voiceover
                 props=["chair_A"],                                    # from assets/models
                 sfx=[("pop.mp3", "fix", 0, .5)])                      # file, anchor, offset s, volume

python3 build.py            final size 1080x1920
python3 build.py --draft    810x1440
python3 build.py --preview  also writes preview.html beside build.py, which plays in an ordinary browser
"""
import json
import pathlib
import re
import subprocess
import sys

ENGINE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ENGINE.parent))
import props as prop_kit  # noqa: E402

W, H = 1080, 1920
PREVIEW = """<style>html,body{width:auto;height:100vh}#root{transform-origin:top left}
#scrub{position:fixed;right:12px;bottom:12px;width:320px;z-index:20}</style>
<input id="scrub" type="range" min="0" max="__END__" step="0.033" value="0">
<script>
(function(){
  var tl = window.__timelines.main, s = document.getElementById("scrub"), playing = false, start = 0;
  function fit(){ document.getElementById("root").style.transform = "scale(" + innerHeight / 1920 + ")"; }
  addEventListener("resize", fit); fit();
  s.oninput = function(){ playing = false; tl.time(+s.value); };
  addEventListener("keydown", function(e){ if (e.code === "Space") { playing = !playing; start = performance.now() - tl.time() * 1000; } });
  // open preview.html?board for one still per camera shot, to approve before rendering
  if (location.search === "?board") addEventListener("load", function(){ setTimeout(function(){
    var host = window.__scene, out = document.createElement("div"), root = document.getElementById("root");
    out.style.cssText = "display:flex;flex-wrap:wrap;gap:16px;padding:16px;font:14px monospace;color:#fff";
    host.shots.forEach(function(t){
      host.render(t);
      var fig = document.createElement("figure"), img = new Image(), cap = document.createElement("figcaption");
      img.src = document.getElementById("world").toDataURL(); img.width = 270;
      var labels = Array.from(document.querySelectorAll(".ov")).filter(function(d){ return +d.style.opacity > .1; }).map(function(d){ return d.textContent.trim(); });
      cap.textContent = t.toFixed(1) + "s " + labels.join(" | "); cap.style.maxWidth = "270px"; fig.append(img, cap); out.append(fig);
    });
    root.style.display = "none"; s.style.display = "none"; document.body.style.cssText = "width:auto;height:auto;overflow:auto"; document.documentElement.style.cssText = document.body.style.cssText; document.body.append(out);
  }, 1500); });
  (function tick(){ if (playing) { var t = ((performance.now() - start) / 1000) % __END__; tl.time(t); s.value = t; } requestAnimationFrame(tick); })();
})();
</script>"""


def _norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def anchor_times(words, anchors):
    norm = [_norm(w["text"]) for w in words]
    out = {}
    for name, phrase in anchors.items():
        toks = [_norm(x) for x in phrase.split() if _norm(x)]
        hit = next((i for i in range(len(norm)) if norm[i:i + len(toks)] == toks), None)
        if hit is None:
            raise SystemExit(f"phrase not found in transcript: {phrase!r}")
        out[name] = round(words[hit]["start"], 3)
    return out


def captions(words):
    """One or two words at a time, at about 60% height."""
    groups, cur = [], []
    for k, w in enumerate(words):
        cur.append(w)
        gap = words[k + 1]["start"] - w["end"] if k + 1 < len(words) else 9
        if len(cur) >= 2 or re.search(r"[.?!,]$", w["text"]) or gap > .18:
            groups.append(cur)
            cur = []
    if cur:
        groups.append(cur)
    html, js = [], []
    for i, g in enumerate(groups):
        start = max(.02, g[0]["start"] - .03)
        end = g[-1]["end"] + .12
        if i + 1 < len(groups):
            end = min(end, groups[i + 1][0]["start"] - .02)
        end = max(end, start + .12)
        text = " ".join(re.sub(r"[.,!?]+$", "", w["text"]) for w in g)
        html.append(f'<div id="cap{i}" class="cap" style="opacity:0">{text}</div>')
        js.append(f'tl.fromTo("#cap{i}",{{opacity:0,scale:.86}},{{opacity:1,scale:1,duration:.08,ease:"back.out(2)"}},{start:.3f});'
                  f'tl.set("#cap{i}",{{opacity:0,visibility:"hidden"}},{end:.3f});')
    return f"""<template>
<style>
#croot {{ position:absolute; inset:0; }}
.cap {{ position:absolute; left:0; width:{W}px; top:1130px; padding:0 80px; box-sizing:border-box; text-align:center;
  font-family:'Nunito',sans-serif; font-weight:900; font-size:62px; line-height:1.1; color:#fff;
  -webkit-text-stroke:11px #1d1a1f; paint-order:stroke fill; text-shadow:0 6px 0 rgba(29,26,31,.9); }}
</style>
<div id="croot" data-composition-id="captions" data-width="{W}" data-height="{H}" data-layout-allow-overlap>
{chr(10).join(html)}
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
window.__timelines["captions"] = tl;
</script>
</template>
"""


def duck_music(assets):
    """If assets/music.* exists, write a copy that drops in level while the voice is speaking."""
    source = next((p for p in sorted(assets.glob("music.*"))), None)
    voice = assets / "voiceover.wav"
    if not source or not voice.exists():
        return None
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(source), "-i", str(voice), "-filter_complex",
                    "[0:a][1:a]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400",
                    str(assets / "music_ducked.wav")], check=True)
    return "music_ducked.wav"


def audio_tags(video, cues, times, end):
    """voiceover.wav plus sound effects from video/assets/sfx/. Missing files are reported, not fatal."""
    tags, missing = [], []
    voice = [("voiceover.wav", None, 0, 1.0)]
    music = duck_music(video / "assets")
    if music:
        voice.append((music, None, 0, .18))
    for i, (name, anchor, offset, volume) in enumerate(voice + list(cues)):
        src = name if anchor is None else f"sfx/{name}"
        if not (video / "assets" / src).exists():
            missing.append(src)
            continue
        start = max(0, (times[anchor] if anchor else 0) + offset)
        track = (9 if name == "voiceover.wav" else 8) if anchor is None else 10 + i % 16
        tags.append(f'<audio id="a{i}" class="clip" src="assets/{src}" data-start="{start:.3f}" '
                    f'data-duration="{end - start:.3f}" data-track-index="{track}" data-volume="{volume}"></audio>')
    return "\n".join(tags), missing


def build(here, anchors, props=(), sfx=(), tail=2.2, argv=None, real=False):
    argv = sys.argv[1:] if argv is None else argv
    here = pathlib.Path(here)
    video = here / "video"
    (video / "compositions").mkdir(parents=True, exist_ok=True)

    data = json.loads((video / "assets/transcript.json").read_text(encoding="utf-8"))
    words = [dict(text=w["text"], start=float(w["start"]), end=float(w["end"]))
             for w in (data["words"] if isinstance(data, dict) else data) if _norm(w["text"])]
    times = anchor_times(words, anchors)
    end = round(words[-1]["end"] + tail, 3)
    rw, rh = (810, 1440) if "--draft" in argv else (W, H)

    module = (ENGINE / "core.js").read_text()
    if real:
        module += "\n" + (ENGINE / "real.js").read_text()
    if props:
        module += "\n" + prop_kit.script(list(props)) + "\n"
    module += "\n" + (here / "scene.js").read_text(encoding="utf-8")

    audio, missing = audio_tags(video, sfx, times, end)
    html = (ENGINE / "page.html").read_text()
    for key, value in (("__END__", f"{end:.3f}"), ("__DATA__", json.dumps({"E": times, "end": end})),
                       ("__RW__", str(rw)), ("__RH__", str(rh)), ("__AUDIO__", audio), ("__MODULE__", module)):
        html = html.replace(key, value)
    (video / "index.html").write_text(html, encoding="utf-8")
    (video / "compositions/captions.html").write_text(captions(words), encoding="utf-8")
    if "--preview" in argv:
        preview = html.replace("</body>", PREVIEW.replace("__END__", f"{end:.3f}") + "\n</body>")
        (here / "preview.html").write_text(preview, encoding="utf-8")

    print(f"built {end:.1f}s, 3D {rw}x{rh}")
    if end >= 80:
        print("WARNING: 80 s or longer. Cut the script.")
    if missing:
        print("MISSING audio:", ", ".join(missing))
