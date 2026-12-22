"""Tighten a generated narration: shorten every silence longer than min_gap to keep seconds,
trim leading silence, then speed the whole read up. Output is 48 kHz stereo WAV.

needs: ffmpeg + ffprobe on PATH
"""
import re
import subprocess

from src.common.ffmpeg import probe_duration


def detect_silences(src, noise=-40, min_gap=0.3):
    """Return (starts, ends): lists of silence boundaries in seconds, from ffmpeg's silencedetect."""
    out = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", src, "-af", f"silencedetect=noise={noise}dB:d={min_gap}", "-f", "null", "-"],
        capture_output=True,
        text=True,
    ).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return starts, ends


def compute_keep_segments(starts, ends, duration, keep):
    """Turn silence boundaries into the (start, end) segments of audio to keep."""
    segments, cur = [], 0.0
    for s, e in zip(starts, ends):
        if s < 0.05:
            cur = max(0, e - 0.08)  # leading silence: drop it, don't keep it as a segment
            continue
        segments.append((cur, s + keep / 2))
        cur = e - keep / 2
    end = starts[-1] + 0.3 if len(starts) > len(ends) else duration  # trailing silence
    segments.append((cur, end))
    return segments


def build_filter_complex(segments, speed):
    """Build the ffmpeg -filter_complex string that trims to segments, concatenates, and retimes."""
    parts = "".join(
        f"[0:a]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,"
        f"afade=t=out:st={max(0, y - x - 0.012):.3f}:d=0.012[s{i}];"
        for i, (x, y) in enumerate(segments)
    )
    joins = "".join(f"[s{i}]" for i in range(len(segments)))
    return f"{parts}{joins}concat=n={len(segments)}:v=0:a=1[c];[c]atempo={speed},aresample=48000[o]"


def cut_gaps(src, dst, speed=1.3, keep=0.22, min_gap=0.3, noise=-40):
    """Run the full pipeline against real files; returns (num_segments, orig_duration, new_duration)."""
    starts, ends = detect_silences(src, noise=noise, min_gap=min_gap)
    duration = probe_duration(src)
    segments = compute_keep_segments(starts, ends, duration, keep)
    fc = build_filter_complex(segments, speed)
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src,
         "-filter_complex", fc, "-map", "[o]", "-ac", "2", dst],
        check=True,
    )
    new_duration = probe_duration(dst)
    return len(segments), duration, new_duration
