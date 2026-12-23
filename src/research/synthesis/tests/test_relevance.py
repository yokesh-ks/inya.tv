from src.research.synthesis.relevance import tokenize, token_overlap_relevance


def test_tokenize_drops_stopwords_and_short_tokens():
    tokens = tokenize("What is the best way to learn Rust?")
    assert "rust" in tokens
    assert "learn" in tokens
    assert "the" not in tokens
    assert "is" not in tokens


def test_tokenize_expands_known_synonyms():
    tokens = tokenize("I love js")
    assert "javascript" in tokens


def test_token_overlap_relevance_scores_exact_phrase_higher_than_irrelevant_text():
    query = "claude code agent"
    relevant = token_overlap_relevance(query, "New release: Claude Code agent update ships today")
    irrelevant = token_overlap_relevance(query, "Local bakery wins award for best sourdough bread")
    assert relevant > irrelevant
    assert relevant > 0.5
    assert irrelevant == 0.0


def test_token_overlap_relevance_caps_generic_only_matches_low():
    # "python" is the only informative token in the query; text matches the
    # generic tokens ("odds", "guide") but never mentions python, so the
    # generic-only cap should kick in rather than scoring on coincidence.
    score = token_overlap_relevance("python odds guide", "Here is the best guide to the odds")
    assert score <= 0.1


def test_token_overlap_relevance_empty_query_returns_half():
    assert token_overlap_relevance("", "anything at all") == 0.5


def test_token_overlap_relevance_hashtag_boosts_match():
    query = "claude"
    without_tag = token_overlap_relevance(query, "check out this cool AI tool")
    with_tag = token_overlap_relevance(query, "check out this cool AI tool", hashtags=["claudecode"])
    assert with_tag > without_tag
