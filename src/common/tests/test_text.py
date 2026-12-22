from src.common.text import words


def test_words_lowercases_and_splits_on_non_alnum():
    assert words("Solo Piano - Calm_Track 2") == ["solo", "piano", "calm", "track", "2"]


def test_words_empty_string_returns_empty_list():
    assert words("") == []
