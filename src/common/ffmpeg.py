"""Thin subprocess wrappers around ffmpeg/ffprobe, shared by the audio services."""
import subprocess


def run_ffmpeg(args, check=True, capture=True):
    """Run ffmpeg with -hide_banner and the given extra args."""
    return subprocess.run(["ffmpeg", "-hide_banner", *args], capture_output=capture, text=True, check=check)


def probe_duration(path):
    """Return a media file's duration in seconds, via ffprobe."""
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        capture_output=True,
        text=True,
    ).stdout
    return float(out)
