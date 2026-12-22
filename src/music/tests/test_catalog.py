import pytest

from src.music import catalog

ROWS = [
    {"Title": "Calm Morning", "Artist": "Ada", "Folder": "Solo Piano", "Duration": "2:30",
     "File": "calm.mp3", "License": "CC0"},
    {"Title": "Storm", "Artist": "Rex", "Folder": "Orchestral", "Duration": "4:15",
     "File": "storm.mp3", "License": "CC0"},
]


def test_to_seconds_parses_mmss():
    assert catalog.to_seconds("2:30") == 150


def test_to_seconds_returns_zero_for_garbage():
    assert catalog.to_seconds("n/a") == 0


def test_search_matches_title_over_folder():
    top, total = catalog.search(ROWS, ["calm"])
    assert total == 1
    assert top[0]["Title"] == "Calm Morning"


def test_search_filters_by_max_duration():
    top, total = catalog.search(ROWS, [], max_duration=200)
    assert [r["Title"] for r in top] == ["Calm Morning"]


def test_search_requires_every_term_to_match():
    top, total = catalog.search(ROWS, ["calm", "storm"])
    assert total == 0


def test_resolve_items_maps_result_numbers():
    last = [{"Folder": "Solo Piano", "File": "calm.mp3"}]
    assert catalog.resolve_items(["1"], last) == last


def test_resolve_items_rejects_out_of_range_number():
    with pytest.raises(ValueError):
        catalog.resolve_items(["2"], [{"Folder": "x", "File": "y"}])


def test_resolve_items_rejects_non_numeric_item():
    with pytest.raises(ValueError):
        catalog.resolve_items(["calm.mp3"], [])


def test_folder_counts_tallies_by_folder():
    assert catalog.folder_counts(ROWS) == {"Solo Piano": 1, "Orchestral": 1}
