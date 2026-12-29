#!/usr/bin/env python3
"""Bring a finished video's audio to about -14 LUFS (two-pass loudnorm). The picture is copied untouched.

usage: python3 scripts/master_audio.py in.mp4 out.mp4
"""
import json
import re
import subprocess
import sys

TARGET = "I=-14:TP=-1.5:LRA=7"


def measure(path):
    log = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", f"loudnorm={TARGET}:print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
    return json.loads(re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", log)[-1])


def main(src, dst):
    m = measure(src)
    second = (f"loudnorm={TARGET}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
              f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-c:v", "copy", "-af", second, "-ar", "48000",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", dst], check=True)
    out = measure(dst)
    print(f"loudness: {m['input_i']} LUFS -> {out['input_i']} LUFS (true peak {out['input_tp']} dBTP)")


if __name__ == "__main__":
    main(*sys.argv[1:3])
