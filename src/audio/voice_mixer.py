"""Make the narration louder in a finished video WITHOUT re-rendering and WITHOUT turning the
music/SFX down. Layers the voiceover track again on top of the existing mix, then a peak
limiter stops clipping. The video stream is copied untouched.

needs: ffmpeg on PATH. Keep the original file as a backup; always boost from the ORIGINAL,
never stack boosts.
"""
import subprocess


def build_filter_complex(gain):
    return (
        f"[1:a]aresample=48000,pan=stereo|c0=c0|c1=c1,volume={gain}[v];[0:a]aresample=48000[m];"
        "[m][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8:attack=3:release=60:level=disabled[a]"
    )


def parse_loudnorm_summary(stderr):
    return [l for l in stderr.splitlines() if "Input Integrated" in l or "Input True Peak" in l]


def boost_voice(src, voice, dst, gain=2.6):
    """Mix voice over src's existing audio, write dst, and return the loudnorm summary lines."""
    fc = build_filter_complex(gain)
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src, "-i", voice, "-filter_complex", fc,
         "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-movflags", "+faststart", dst],
        check=True,
    )
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", dst, "-af", "loudnorm=print_format=summary", "-f", "null", "-"],
        capture_output=True,
        text=True,
    ).stderr
    return parse_loudnorm_summary(r)
