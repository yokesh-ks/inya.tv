from pathlib import Path
from unittest import mock

from src.common.http_cache import cached_path


def test_cached_path_downloads_when_missing(tmp_path):
    def fake_retrieve(url, dest):
        Path(dest).write_text("data")

    with mock.patch("urllib.request.urlretrieve", side_effect=fake_retrieve) as retrieve:
        path = cached_path(str(tmp_path), "catalog.csv", "http://example.com/catalog.csv")

    retrieve.assert_called_once()
    assert path == str(tmp_path / "catalog.csv")
    assert Path(path).read_text() == "data"


def test_cached_path_skips_download_when_fresh(tmp_path):
    target = tmp_path / "catalog.csv"
    target.write_text("cached")

    with mock.patch("urllib.request.urlretrieve") as retrieve:
        path = cached_path(str(tmp_path), "catalog.csv", "http://example.com/catalog.csv")

    retrieve.assert_not_called()
    assert path == str(target)


def test_cached_path_redownloads_when_stale(tmp_path):
    target = tmp_path / "catalog.csv"
    target.write_text("old")

    def fake_retrieve(url, dest):
        Path(dest).write_text("fresh")

    with mock.patch("urllib.request.urlretrieve", side_effect=fake_retrieve) as retrieve:
        path = cached_path(str(tmp_path), "catalog.csv", "http://example.com/catalog.csv", max_age=0)

    retrieve.assert_called_once()
    assert Path(path).read_text() == "fresh"
