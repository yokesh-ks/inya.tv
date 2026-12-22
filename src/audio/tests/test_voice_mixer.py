from src.audio.voice_mixer import build_filter_complex, parse_loudnorm_summary


def test_build_filter_complex_applies_gain_to_voice_only():
    fc = build_filter_complex(gain=2.6)
    assert "volume=2.6" in fc
    assert "alimiter=limit=0.8" in fc


def test_parse_loudnorm_summary_keeps_only_integrated_and_true_peak_lines():
    stderr = (
        "Input Integrated:    -16.0 LUFS\n"
        "Input True Peak:      -1.0 dBTP\n"
        "Input LRA:             7.0 LU\n"
    )
    lines = parse_loudnorm_summary(stderr)
    assert lines == ["Input Integrated:    -16.0 LUFS", "Input True Peak:      -1.0 dBTP"]
