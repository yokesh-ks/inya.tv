from unittest import mock

from src.common.ffmpeg import probe_duration


def test_probe_duration_parses_ffprobe_output():
    with mock.patch("subprocess.run") as run:
        run.return_value.stdout = "12.345\n"
        duration = probe_duration("clip.wav")
    assert duration == 12.345
