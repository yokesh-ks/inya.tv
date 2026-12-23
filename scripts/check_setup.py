#!/usr/bin/env python3
"""Check what this machine can do before building a YouTube upload, and say how to fix what's missing.

    python3 scripts/check_setup.py

Required: ffmpeg and Pillow. Transcription needs one of: an existing transcript file, or
faster-whisper. No external API of any kind.
"""
import importlib.util, os, platform, re, shutil, subprocess, sys

system = platform.system()
INSTALL_FFMPEG = {"Darwin": "brew install ffmpeg", "Windows": "winget install ffmpeg",
                  "Linux": "sudo apt install ffmpeg   (or your distro's package manager)"}.get(system, "install ffmpeg")
ok = True


def line(status, name, detail):
    print(f"[{status}] {name}: {detail}")


if sys.version_info < (3, 8):
    ok = False
    line("missing", "Python", f"{platform.python_version()}; needs 3.8 or newer")
else:
    line("ok", "Python", platform.python_version())

if shutil.which("ffmpeg") and shutil.which("ffprobe"):
    v = subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True).stdout.split("\n")[0]
    line("ok", "ffmpeg", v.replace("ffmpeg version ", "")[:60])
else:
    ok = False
    line("missing", "ffmpeg", INSTALL_FFMPEG)

if importlib.util.find_spec("PIL"):
    import PIL
    ver = tuple(int(x) for x in re.findall(r"\d+", PIL.__version__)[:2])
    if ver < (8, 2):
        ok = False
        line("old", "Pillow", f"{PIL.__version__}; needs 8.2 or newer: pip install --upgrade pillow")
    else:
        line("ok", "Pillow", f"{PIL.__version__}, thumbnails and previews")
else:
    ok = False
    line("missing", "Pillow", "pip install pillow")

if importlib.util.find_spec("cv2"):
    line("ok", "OpenCV", "faces are scored when picking thumbnail frames")
else:
    line("optional", "OpenCV", "pip install opencv-python-headless (scores faces in thumbnail frames)")

if importlib.util.find_spec("faster_whisper"):
    line("ok", "Transcription", "local faster-whisper")
else:
    line("choose", "Transcription",
         "use an existing .srt/.vtt (--from), or pip install faster-whisper (free, local, slower)")

py = "py" if system == "Windows" else "python3"
print(f"\nReady. Run the scripts with: {py} scripts/transcribe.py ..." if ok else "\nInstall the missing items above, then run this again.")
sys.exit(0 if ok else 1)
