from src.research.synthesis.dedupe import (
    dedupe_items,
    hybrid_similarity,
    jaccard_similarity,
    normalize_text,
)
from src.research.utils.schema import SourceItem


def _item(item_id, source="techcrunch", title="", body="", url=""):
    return SourceItem(item_id=item_id, source=source, title=title, body=body, url=url)


def test_normalize_text_strips_punctuation_and_collapses_whitespace():
    assert normalize_text("Hello,   World!!") == "hello world"


def test_jaccard_similarity_identical_sets_is_one():
    assert jaccard_similarity({"a", "b"}, {"a", "b"}) == 1.0


def test_jaccard_similarity_empty_sets_is_zero():
    assert jaccard_similarity(set(), set()) == 0.0


def test_hybrid_similarity_detects_near_duplicate_text():
    a = "Apple unveils new iPhone 17 at today's event"
    b = "Apple unveils the new iPhone 17 at today's big event"
    c = "Local bakery wins award for best sourdough bread"
    assert hybrid_similarity(a, b) > 0.7
    assert hybrid_similarity(a, c) < 0.3


def test_dedupe_items_collapses_exact_url_duplicates_ignoring_www():
    items = [
        _item("1", title="Story", body="Some story body text here", url="https://www.example.com/story"),
        _item("2", title="Story", body="Some story body text here", url="https://example.com/story"),
    ]
    result = dedupe_items(items)
    assert len(result) == 1


def test_dedupe_items_collapses_near_duplicate_text_and_keeps_distinct_topics():
    items = [
        _item("1", title="Apple unveils new iPhone 17", body="Apple unveils new iPhone 17 at today's event", url="https://a.com/1"),
        _item("2", title="Apple unveils the new iPhone 17", body="Apple unveils the new iPhone 17 at today's big event", url="https://a.com/2"),
        _item("3", title="Bakery wins award", body="Local bakery wins award for best sourdough bread", url="https://a.com/3"),
    ]
    result = dedupe_items(items)
    assert len(result) == 2
    assert {item.item_id for item in result} == {"1", "3"}
