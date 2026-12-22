#!/usr/bin/env python3
"""Make the narration louder in a finished video WITHOUT re-rendering and WITHOUT turning the music/SFX down.
It layers the voiceover track again on top of the existing mix, then a peak limiter stops clipping.
The video stream is copied untouched.

usage: python voice_boost.py in.mp4 voiceover.wav out.mp4 [--gain 2.6]
  --gain 1.75 ~ +5 dB voice, 2.6 ~ +7 dB voice (what creators usually end up wanting)
needs: ffmpeg on PATH. Keep the original file as a backup; always boost from the ORIGINAL, never stack boosts.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from src.audio.voice_mixer import boost_voice  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("voice")
ap.add_argument("dst")
ap.add_argument("--gain", type=float, default=2.6)
a = ap.parse_args()

lines = boost_voice(a.src, a.voice, a.dst, gain=a.gain)
print("\n".join(lines))
