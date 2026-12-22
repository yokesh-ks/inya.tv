#!/usr/bin/env python3
"""Tighten a generated narration: shorten every silence longer than --min-gap to --keep seconds,
trim leading silence, then speed the whole read up (default 1.3x). Output is 48 kHz stereo WAV.

usage: python cut_gaps.py voice_raw.wav voiceover.wav [--speed 1.3] [--keep 0.22] [--min-gap 0.3] [--noise -40]
needs: ffmpeg + ffprobe on PATH
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from src.audio.gap_cutter import cut_gaps  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("dst")
ap.add_argument("--speed", type=float, default=1.3, help="atempo factor (0.5-2.0)")
ap.add_argument("--keep", type=float, default=0.22, help="seconds of silence to leave in each gap")
ap.add_argument("--min-gap", type=float, default=0.3, help="only gaps longer than this are shortened")
ap.add_argument("--noise", type=float, default=-40, help="silence threshold in dB")
a = ap.parse_args()

n, dur, new = cut_gaps(a.src, a.dst, speed=a.speed, keep=a.keep, min_gap=a.min_gap, noise=a.noise)
print(f"{n} pieces, {dur:.1f}s -> {new:.1f}s")
