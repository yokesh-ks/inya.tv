#!/usr/bin/env python3
"""Check a finished video (or its phone copy): length, size, bitrate, loudness and blown-out frames.

usage: python3 scripts/check_video.py video.mp4
Exits 1 if anything fails.
"""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from master_audio import measure  # noqa: E402

W, H = 54, 96       # sample frames are shrunk to this
CLIPPED = 240       # a channel at or above this is treated as clipped
MAX_SHARE = .35     # flag a frame when more of it than this is clipped


def main(path):
    probe = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height:format=duration,bit_rate",
                                       "-of", "json", path], capture_output=True, text=True, check=True).stdout)
    video = next(s for s in probe["streams"] if s["codec_type"] == "video")
    seconds, mbps = float(probe["format"]["duration"]), int(probe["format"]["bit_rate"]) / 1e6
    loudness = float(measure(path)["input_i"])
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", f"fps=1,scale={W}:{H}", "-pix_fmt", "rgb24",
                          "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    size = W * H * 3
    blown = []
    for n in range(len(raw) // size):
        f = raw[n * size:(n + 1) * size]
        share = sum(max(f[i:i + 3]) >= CLIPPED for i in range(0, size, 3)) / (W * H)
        if share > MAX_SHARE:
            blown.append(n)

    results = [
        (seconds < 80, f"length {seconds:.1f} s (must be under 80)"),
        (video["width"] >= 1080 and video["height"] >= 1920, f"size {video['width']}x{video['height']}, {mbps:.1f} Mbps"),
        (-16 <= loudness <= -12, f"loudness {loudness:.1f} LUFS (target -14)"),
        (not blown, f"blown-out frames: {len(blown)}" + (f", at seconds {blown[:10]}" if blown else "")),
    ]
    for ok, text in results:
        print("PASS" if ok else "FAIL", text)
    sys.exit(0 if all(ok for ok, _ in results) else 1)


if __name__ == "__main__":
    main(sys.argv[1])
