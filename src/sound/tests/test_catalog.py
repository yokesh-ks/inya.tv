import pytest

from src.sound import catalog

ROWS = [
    {"path": "sounds/sfx-kit/whooshes/whoosh-fast-hard.wav", "category": "whooshes",
     "duration_s": "0.8", "source": "sfx-kit"},
    {"path": "sounds/ambience/rain-light.wav", "category": "ambience",
     "duration_s": "30.0", "source": "ambience-pack"},
]


def test_score_matches_filename_over_category():
    assert catalog.score(ROWS[0], ["whoosh"]) > 0
    assert catalog.score(ROWS[1], ["whoosh"]) == 0


def test_search_filters_by_max_duration():
    top, total = catalog.search(ROWS, [], max_duration=1.0)
    assert [r["path"] for r in top] == [ROWS[0]["path"]]


def test_search_prefers_duration_closest_to_one_second_on_tie():
    rows = [
        {"path": "a.wav", "category": "x", "duration_s": "0.5", "source": "s"},
        {"path": "b.wav", "category": "x", "duration_s": "1.0", "source": "s"},
    ]
    top, total = catalog.search(rows, [])
    assert top[0]["path"] == "b.wav"


def test_resolve_items_prefixes_bare_names_with_sounds():
    assert catalog.resolve_items(["whoosh.wav"], []) == ["sounds/whoosh.wav"]


def test_resolve_items_leaves_full_paths_untouched():
    assert catalog.resolve_items(["sounds/whoosh.wav"], []) == ["sounds/whoosh.wav"]


def test_resolve_items_rejects_out_of_range_number():
    with pytest.raises(ValueError):
        catalog.resolve_items(["5"], [])


def test_category_counts_groups_by_source_and_category():
    assert catalog.category_counts(ROWS) == {
        "sfx-kit/whooshes": 1,
        "ambience-pack/ambience": 1,
    }
