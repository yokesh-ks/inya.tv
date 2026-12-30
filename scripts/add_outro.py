"""Add the 3 s outro card (logo, "Thanks for watching", "Like & share") to finished videos.

    python3 scripts/add_outro.py productions/<date>-<slug> [...]

Works on each .mp4 at the top of a production folder: the last frame is held behind
the card, with a soft pop. The original is kept in <folder>/work/before_outro/ and is
always the input, so running this again never stacks a second outro.
Needs ffmpeg and a Chrome.
"""
import base64
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOGO = ROOT / "assets/toon3d/core/logo-light.svg"
FONT = ROOT / "assets/fonts/Inter.ttf"
POP = ROOT / ".agents/skills/build-up-shorts/examples/outro-pop.wav"
SECONDS = 3


def chrome():
    shells = sorted(pathlib.Path.home().glob(".cache/hyperframes/chrome/chrome-headless-shell/*/*/chrome-headless-shell"))
    for path in [*reversed(shells), pathlib.Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")]:
        if path.exists():
            return str(path)
    raise SystemExit("no Chrome found; run `npx hyperframes browser ensure`")


def data(path, mime):
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode()}"


def card(tmp):
    page = tmp / "card.html"
    page.write_text(f"""<!doctype html><meta charset="UTF-8"><style>
@font-face {{ font-family:Card; src:url({data(FONT, "font/ttf")}); }}
html,body {{ margin:0; width:1080px; height:1920px; overflow:hidden; }}
body {{ display:flex; flex-direction:column; align-items:center; justify-content:center; gap:60px;
  padding-bottom:220px; box-sizing:border-box; background:rgba(16,17,21,.8); font-family:Card; font-weight:900; }}
img {{ width:440px; }}
h2 {{ margin:0; font-size:82px; line-height:1.15; color:#fff; text-align:center; max-width:560px; }}
p {{ margin:0; font-size:60px; color:#1d1a1f; background:#ffd84a; border:7px solid #1d1a1f; border-radius:70px;
  padding:18px 44px; box-shadow:0 9px 0 #1d1a1f; white-space:nowrap; }}
</style><img src="{data(LOGO, "image/svg+xml")}"><h2>Thanks for watching</h2><p>Like &amp; share</p>""", encoding="utf-8")
    png = tmp / "card.png"
    subprocess.run([chrome(), "--headless", "--hide-scrollbars", "--default-background-color=00000000",
                    "--window-size=1080,1920", f"--screenshot={png}", page.as_uri()],
                   check=True, capture_output=True, timeout=120)
    return png


def probe(video):
    out = subprocess.run(["ffprobe", "-v", "error", "-of", "json", "-show_entries",
                          "stream=codec_type,width,height,r_frame_rate,duration", str(video)],
                         check=True, capture_output=True, text=True).stdout
    return next(s for s in json.loads(out)["streams"] if s["codec_type"] == "video")


def add(video, png):
    keep = video.parent / "work" / "before_outro" / video.name
    if not keep.exists():
        keep.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(video, keep)
    info = probe(keep)
    w, h, fps, end = info["width"], info["height"], info["r_frame_rate"], float(info["duration"])
    graph = (f"[0:v]tpad=stop_mode=clone:stop_duration={SECONDS}[base];"
             f"[1:v]scale={w}:{h},format=rgba,fade=in:st={end:.3f}:d=0.4:alpha=1[card];"
             f"[base][card]overlay=enable='gte(t,{end:.3f})':shortest=1,format=yuv420p[v];"
             f"[0:a]apad=pad_dur={SECONDS}[voice];"
             f"[2:a]volume=0.3,adelay={int((end + .05) * 1000)}:all=1[pop];"
             f"[voice][pop]amix=inputs=2:duration=first:normalize=0[a]")
    quality = ["-b:v", "2600k"] if "(phone)" in video.name else ["-crf", "17"]
    out = keep.parent / ("new_" + video.name)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(keep), "-loop", "1", "-framerate", fps, "-i", str(png),
                    "-i", str(POP), "-filter_complex", graph, "-map", "[v]", "-map", "[a]", "-t", f"{end + SECONDS:.3f}",
                    "-c:v", "libx264", *quality, "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)],
                   check=True)
    out.replace(video)
    print(f"{video.parent.name}/{video.name}: {end:.1f} s -> {end + SECONDS:.1f} s", flush=True)


if __name__ == "__main__":
    if not sys.argv[1:]:
        raise SystemExit(__doc__)
    with tempfile.TemporaryDirectory() as tmp:
        png = card(pathlib.Path(tmp))
        for folder in sys.argv[1:]:
            for video in sorted(pathlib.Path(folder).glob("*.mp4")):
                add(video, png)
