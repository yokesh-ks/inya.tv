from datetime import datetime, timedelta, timezone

import pytest

from src.research.utils.dates import (
    days_ago,
    format_window,
    get_date_confidence,
    get_date_range,
    iso_day,
    is_today,
    parse_as_of_date,
    parse_date,
    provider_publication_day,
    reader_end_date,
    recency_score,
    timestamp_to_date,
    x_date_filters,
)


def test_x_date_filters_builds_since_until_range():
    assert x_date_filters("2026-01-01", "2026-01-10") == "since:2026-01-01 until:2026-01-11"


def test_parse_as_of_date_normalizes_valid_date():
    assert parse_as_of_date("2026-03-05") == "2026-03-05"


def test_parse_as_of_date_none_input_returns_none():
    assert parse_as_of_date(None) is None


def test_parse_as_of_date_rejects_malformed_string():
    with pytest.raises(ValueError):
        parse_as_of_date("not-a-date")


def test_parse_as_of_date_rejects_blank_string():
    with pytest.raises(ValueError):
        parse_as_of_date("   ")


def test_get_date_range_uses_as_of_date_as_end():
    from_date, to_date = get_date_range(days=10, as_of_date="2026-06-15")
    assert (from_date, to_date) == ("2026-06-05", "2026-06-15")


def test_get_date_range_rejects_negative_days():
    with pytest.raises(ValueError):
        get_date_range(days=-1)


def test_reader_end_date_pulls_back_a_day_west_of_utc():
    # 5pm in a UTC-8 zone on Nov 10 is already Nov 11 in UTC.
    local_tz = timezone(timedelta(hours=-8))
    now = datetime(2026, 11, 10, 17, 0, tzinfo=local_tz)
    assert reader_end_date("2026-11-11", now=now).isoformat() == "2026-11-10"


def test_reader_end_date_leaves_non_current_as_of_date_unchanged():
    now = datetime(2026, 11, 10, 17, 0, tzinfo=timezone.utc)
    assert reader_end_date("2026-09-01", now=now).isoformat() == "2026-09-01"


def test_is_today_true_for_utc_today():
    now = datetime(2026, 11, 10, 12, 0, tzinfo=timezone.utc)
    assert is_today("2026-11-10", now=now) is True


def test_is_today_false_for_other_day():
    now = datetime(2026, 11, 10, 12, 0, tzinfo=timezone.utc)
    assert is_today("2026-11-09", now=now) is False


def test_format_window_same_year_omits_repeated_year():
    now = datetime(2026, 11, 10, 12, 0, tzinfo=timezone.utc)
    assert format_window("2026-10-11", "2026-11-10", now=now) == "Oct 11 to Nov 10, 2026"


def test_format_window_crosses_year_boundary_shows_both_years():
    now = datetime(2026, 1, 5, 12, 0, tzinfo=timezone.utc)
    assert format_window("2025-12-15", "2026-01-05", now=now) == "Dec 15, 2025 to Jan 5, 2026"


def test_parse_date_handles_iso_format_with_z_suffix():
    parsed = parse_date("2026-05-01T10:00:00Z")
    assert parsed == datetime(2026, 5, 1, 10, 0, tzinfo=timezone.utc)


def test_parse_date_handles_plain_yyyy_mm_dd():
    parsed = parse_date("2026-05-01")
    assert parsed == datetime(2026, 5, 1, tzinfo=timezone.utc)


def test_parse_date_handles_unix_seconds_string():
    parsed = parse_date("1700000000")
    assert parsed == datetime.fromtimestamp(1700000000, tz=timezone.utc)


def test_parse_date_returns_none_for_malformed_input():
    assert parse_date("not-a-date") is None


def test_parse_date_returns_none_for_empty_string():
    assert parse_date("") is None


def test_parse_date_returns_none_for_none():
    assert parse_date(None) is None


def test_iso_day_from_ten_char_date():
    assert iso_day("2026-07-04") == "2026-07-04"


def test_iso_day_from_full_timestamp_with_offset():
    assert iso_day("2026-07-04T23:30:00-05:00") == "2026-07-05"


def test_iso_day_returns_none_for_malformed_value():
    assert iso_day("garbage") is None


def test_iso_day_returns_none_for_blank_value():
    assert iso_day("   ") is None


def test_provider_publication_day_parses_full_timestamp():
    assert provider_publication_day("2026-02-01T00:00:00Z") == "2026-02-01"


def test_provider_publication_day_parses_date_prefixed_label():
    assert provider_publication_day("2026-02-01 - breaking news headline") == "2026-02-01"


def test_provider_publication_day_returns_none_for_non_string():
    assert provider_publication_day(12345) is None


def test_timestamp_to_date_converts_float_seconds():
    assert timestamp_to_date(1700000000.0) == datetime.fromtimestamp(
        1700000000.0, tz=timezone.utc
    ).date().isoformat()


def test_timestamp_to_date_returns_none_for_non_numeric():
    assert timestamp_to_date("not-a-number") is None


def test_timestamp_to_date_returns_none_for_none():
    assert timestamp_to_date(None) is None


def test_get_date_confidence_high_inside_window():
    assert get_date_confidence("2026-06-15", "2026-06-01", "2026-06-30") == "high"


def test_get_date_confidence_low_outside_window():
    assert get_date_confidence("2026-07-01", "2026-06-01", "2026-06-30") == "low"


def test_get_date_confidence_low_for_missing_date():
    assert get_date_confidence(None, "2026-06-01", "2026-06-30") == "low"


def test_days_ago_computes_difference_against_reference_date():
    assert days_ago("2026-06-01", reference_date="2026-06-10") == 9


def test_days_ago_returns_none_for_invalid_date():
    assert days_ago("not-a-date", reference_date="2026-06-10") is None


def test_recency_score_full_score_for_zero_age():
    assert recency_score("2026-06-10", max_days=30, reference_date="2026-06-10") == 100


def test_recency_score_zero_for_age_at_or_past_max_days():
    assert recency_score("2026-05-01", max_days=30, reference_date="2026-06-10") == 0


def test_recency_score_zero_for_missing_date():
    assert recency_score(None, max_days=30, reference_date="2026-06-10") == 0
