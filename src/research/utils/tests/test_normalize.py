import pytest

from src.research.utils.normalize import (
    _date_confidence,
    _domain_from_url,
    _normalize_arxiv,
    _normalize_github,
    _normalize_polymarket,
    _normalize_stocktwits,
    _normalize_techmeme,
    _normalize_trendshift,
    _remap_comments,
    filter_by_date_range,
    normalize_source_items,
    select_text_comments,
)
from src.research.utils.schema import SourceItem


def _item(**overrides):
    base = dict(
        item_id="1",
        source="reddit",
        title="t",
        body="b",
        url="https://example.com",
        published_at=None,
        metadata={},
    )
    base.update(overrides)
    return SourceItem(**base)


def test_filter_by_date_range_keeps_items_inside_window():
    items = [_item(published_at="2026-06-15")]
    filtered = filter_by_date_range(items, "2026-06-01", "2026-06-30")
    assert filtered == items


def test_filter_by_date_range_drops_items_outside_window():
    items = [_item(published_at="2026-07-01")]
    assert filter_by_date_range(items, "2026-06-01", "2026-06-30") == []


def test_filter_by_date_range_keeps_undated_items_by_default():
    items = [_item(published_at=None)]
    assert filter_by_date_range(items, "2026-06-01", "2026-06-30") == items


def test_filter_by_date_range_drops_undated_items_when_require_date():
    items = [_item(published_at=None, source="grounding")]
    assert filter_by_date_range(items, "2026-06-01", "2026-06-30", require_date=True) == []


def test_select_text_comments_keeps_provider_order_without_like_key():
    rows = [{"text": "first"}, {"text": "second"}, {"text": "third"}]
    result = select_text_comments(rows, limit=2)
    assert [text for _, text in result] == ["first", "second"]


def test_select_text_comments_sorts_by_likes_when_like_key_given():
    rows = [
        {"text": "low", "likes": 1},
        {"text": "high", "likes": 100},
    ]
    result = select_text_comments(rows, limit=2, like_key="likes")
    assert [text for _, text in result] == ["high", "low"]


def test_select_text_comments_skips_blank_text():
    rows = [{"text": "   "}, {"text": "real"}]
    result = select_text_comments(rows, limit=5)
    assert [text for _, text in result] == ["real"]


def test_select_text_comments_returns_empty_for_non_list_rows():
    assert select_text_comments("not-a-list", limit=5) == []


def test_select_text_comments_returns_empty_for_zero_limit():
    assert select_text_comments([{"text": "x"}], limit=0) == []


def test_remap_comments_maps_source_specific_keys_to_shared_shape():
    raw = [{"likes": 42, "text": "nice post", "author": "a", "date": "2026-01-01"}]
    result = _remap_comments(raw, score_keys=("score", "likes"), excerpt_keys=("excerpt", "text"))
    assert result == [
        {"score": 42, "excerpt": "nice post", "author": "a", "date": "2026-01-01"}
    ]


def test_remap_comments_defaults_missing_score_to_zero():
    raw = [{"text": "no score field"}]
    result = _remap_comments(raw, score_keys=("score", "likes"), excerpt_keys=("text",))
    assert result[0]["score"] == 0


def test_remap_comments_preserves_absent_score_as_none_when_requested():
    raw = [{"text": "unranked"}]
    result = _remap_comments(
        raw, score_keys=("score",), excerpt_keys=("text",), preserve_absent_score=True
    )
    assert result[0]["score"] is None


def test_remap_comments_skips_non_dict_entries():
    assert _remap_comments(["not-a-dict"], score_keys=("score",), excerpt_keys=("text",)) == []


def test_domain_from_url_extracts_lowercase_netloc():
    assert _domain_from_url("https://Example.COM/path") == "example.com"


def test_domain_from_url_returns_none_for_empty_string():
    assert _domain_from_url("") is None


def test_date_confidence_uses_explicit_field_when_present():
    item = {"date_confidence": "high", "date": "2026-06-01"}
    assert _date_confidence(item, "2026-01-01", "2026-12-31") == "high"


def test_date_confidence_falls_back_to_default_when_no_date():
    item = {}
    assert _date_confidence(item, "2026-01-01", "2026-12-31", default="low") == "low"


def test_date_confidence_derives_from_date_when_no_explicit_field():
    item = {"date": "2026-06-01"}
    assert _date_confidence(item, "2026-01-01", "2026-12-31") == "high"


def test_normalize_stocktwits_maps_symbol_into_container():
    item = {
        "id": "ST1",
        "title": "TSLA up",
        "snippet": "Tesla rallying",
        "url": "https://stocktwits.com/x",
        "author": "trader1",
        "date": "2026-06-10",
        "metadata": {"symbol": "TSLA"},
    }
    result = _normalize_stocktwits("stocktwits", item, 0, "2026-06-01", "2026-06-30")
    assert result.container == "TSLA"
    assert result.date_confidence == "high"


def test_normalize_stocktwits_generates_id_when_missing():
    result = _normalize_stocktwits("stocktwits", {}, 3, "2026-06-01", "2026-06-30")
    assert result.item_id == "ST4"


def test_normalize_trendshift_defaults_title_when_missing():
    result = _normalize_trendshift("trendshift", {}, 2, "2026-06-01", "2026-06-30")
    assert result.title == "Trendshift repository 3"
    assert result.container == "Trendshift"


def test_normalize_arxiv_joins_title_and_summary_into_body():
    item = {"id": "AX1", "title": "A Paper", "summary": "Does a thing."}
    result = _normalize_arxiv("arxiv", item, 0, "2026-06-01", "2026-06-30")
    assert result.body == "A Paper\n\nDoes a thing."
    assert result.metadata["summary"] == "Does a thing."


def test_normalize_arxiv_defaults_authors_to_empty_list_for_bad_type():
    item = {"authors": "not-a-list"}
    result = _normalize_arxiv("arxiv", item, 0, "2026-06-01", "2026-06-30")
    assert result.metadata["authors"] == []


def test_normalize_techmeme_uses_headline_as_both_title_and_body():
    item = {"title": "Big news", "source_name": "TechCrunch"}
    result = _normalize_techmeme("techmeme", item, 0, "2026-06-01", "2026-06-30")
    assert result.title == "Big news"
    assert result.body == "Big news"
    assert result.container == "TechCrunch"


def test_normalize_techmeme_falls_back_to_techmeme_container_when_no_source():
    item = {"title": "Headline"}
    result = _normalize_techmeme("techmeme", item, 0, "2026-06-01", "2026-06-30")
    assert result.container == "Techmeme"


def test_normalize_polymarket_prefers_volume1mo_over_volume24hr():
    item = {"event_id": "E1", "title": "Will X happen?", "volume1mo": 500, "volume24hr": 10}
    result = _normalize_polymarket("polymarket", item, 0, "2026-06-01", "2026-06-30")
    assert result.engagement["volume"] == 500


def test_normalize_polymarket_defaults_engagement_to_zero_when_missing():
    result = _normalize_polymarket("polymarket", {}, 0, "2026-06-01", "2026-06-30")
    assert result.engagement == {"volume": 0, "liquidity": 0}


def test_normalize_github_joins_title_snippet_and_comments():
    item = {
        "id": "GH1",
        "title": "Fix bug",
        "snippet": "Resolves crash",
        "metadata": {"top_comments": [{"excerpt": "lgtm"}]},
    }
    result = _normalize_github("github", item, 0, "2026-06-01", "2026-06-30")
    assert "Fix bug" in result.body
    assert "Resolves crash" in result.body
    assert "lgtm" in result.body


def test_normalize_github_defaults_title_when_missing():
    result = _normalize_github("github", {}, 4, "2026-06-01", "2026-06-30")
    assert result.title == "GitHub item 5"


def test_normalize_source_items_raises_for_unsupported_source():
    with pytest.raises(ValueError):
        normalize_source_items("not-a-real-source", [], "2026-06-01", "2026-06-30")


def test_normalize_source_items_filters_out_of_window_stocktwits_item():
    items = [{"id": "ST1", "title": "old", "date": "2026-05-01"}]
    result = normalize_source_items("stocktwits", items, "2026-06-01", "2026-06-30")
    assert result == []
