from unittest import mock

from src.audio.gap_cutter import build_filter_complex, compute_keep_segments, detect_silences


def test_compute_keep_segments_trims_leading_silence():
    segments = compute_keep_segments(starts=[0.0], ends=[1.0], duration=5.0, keep=0.2)
    assert segments == [(0.92, 5.0)]


def test_compute_keep_segments_shortens_a_mid_clip_gap():
    segments = compute_keep_segments(starts=[2.0], ends=[3.0], duration=5.0, keep=0.2)
    assert segments == [(0.0, 2.1), (2.9, 5.0)]


def test_compute_keep_segments_handles_unmatched_trailing_silence():
    # a silence_start with no matching silence_end (clip ends mid-silence) extends
    # past that start rather than running to the probed duration
    segments = compute_keep_segments(starts=[4.0, 9.7], ends=[4.0], duration=5.0, keep=0.2)
    assert segments[-1][1] == 9.7 + 0.3


def test_build_filter_complex_concatenates_all_segments():
    fc = build_filter_complex([(0.0, 1.0), (2.0, 3.0)], speed=1.3)
    assert fc.count("atrim=") == 2
    assert "concat=n=2:v=0:a=1[c]" in fc
    assert "atempo=1.3" in fc


def test_detect_silences_parses_ffmpeg_stderr():
    stderr = "silence_start: 1.234\nsilence_end: 2.345 | silence_duration: 1.111\n"
    with mock.patch("subprocess.run") as run:
        run.return_value.stderr = stderr
        starts, ends = detect_silences("in.wav")
    assert starts == [1.234]
    assert ends == [2.345]
