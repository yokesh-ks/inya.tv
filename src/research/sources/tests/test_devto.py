from unittest import mock

from src.research.sources.devto import SEARCH_URL, parse_devto_response, search_devto


def test_search_devto_hits_forem_search_once_and_keeps_relevant_article():
    fake_articles = [
        {
            "id": 1,
            "title": "Rust performance tips",
            "description": "optimizing Rust code for speed",
            "tag_list": ["rust", "performance"],
            "published_at": "2026-11-05T12:00:00Z",
            "public_reactions_count": 5,
            "comments_count": 2,
        },
        {
            "id": 2,
            "title": "Completely unrelated cooking recipe",
            "description": "how to bake bread",
            "tag_list": ["cooking"],
            "published_at": "2026-11-06T12:00:00Z",
            "public_reactions_count": 0,
            "comments_count": 0,
        },
    ]

    with mock.patch(
        "src.research.sources.devto.http.request", return_value=fake_articles,
    ) as request:
        result = search_devto("rust", from_date="2026-11-01", to_date=None, tags=None, search_query="rust")

    request.assert_called_once()
    args, _ = request.call_args
    assert args[0] == "GET"
    assert args[1].startswith(SEARCH_URL)

    assert [a["id"] for a in result["articles"]] == [1]


def test_parse_devto_response_normalizes_articles():
    response = {
        "articles": [
            {
                "id": 42,
                "title": "Rust performance tips",
                "url": "https://dev.to/jane/rust-performance-tips",
                "description": "optimizing Rust code for speed",
                "user": {"username": "jane", "name": "Jane Doe"},
                "published_at": "2026-11-05T12:00:00Z",
                "public_reactions_count": 10,
                "comments_count": 3,
                "tag_list": ["rust", "performance"],
                "reading_time_minutes": 4,
                "_devto_match": "tag:rust",
            },
        ]
    }

    items = parse_devto_response(response, query="rust")

    assert len(items) == 1
    item = items[0]
    assert item["id"] == "42"
    assert item["title"] == "Rust performance tips"
    assert item["url"] == "https://dev.to/jane/rust-performance-tips"
    assert item["author"] == "jane"
    assert item["date"] == "2026-11-05"
    assert item["text"] == "optimizing Rust code for speed"
    assert item["engagement"] == {"reactions": 10, "comments": 3}
    assert item["metadata"]["tags"] == ["rust", "performance"]
    assert 0.0 <= item["relevance"] <= 1.0
