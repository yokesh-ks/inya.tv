from src.research.synthesis.cluster import cluster_candidates
from src.research.utils.schema import Candidate, QueryPlan


def _candidate(candidate_id, title, snippet="", source="reddit", final_score=1.0):
    return Candidate(
        candidate_id=candidate_id,
        item_id=candidate_id,
        source=source,
        title=title,
        url=f"https://example.com/{candidate_id}",
        snippet=snippet,
        subquery_labels=[],
        native_ranks={},
        local_relevance=0.5,
        freshness=0,
        engagement=0,
        source_quality=0.5,
        rrf_score=0.0,
        sources=[source],
        final_score=final_score,
    )


def _plan(intent="opinion", cluster_mode="auto"):
    return QueryPlan(
        intent=intent,
        freshness_mode="any",
        cluster_mode=cluster_mode,
        raw_topic="iphone",
        subqueries=[],
        source_weights={},
    )


def test_cluster_candidates_groups_near_duplicate_stories_together():
    candidates = [
        _candidate("1", "Apple unveils new iPhone 17", "Apple unveils new iPhone 17 at today's event"),
        _candidate("2", "Apple unveils the new iPhone 17", "Apple unveils the new iPhone 17 at today's big event"),
        _candidate("3", "Bakery wins award", "Local bakery wins award for best sourdough bread"),
    ]
    clusters = cluster_candidates(candidates, _plan())
    assert len(clusters) == 2
    sizes = sorted(len(c.candidate_ids) for c in clusters)
    assert sizes == [1, 2]
    grouped = next(c for c in clusters if len(c.candidate_ids) == 2)
    assert set(grouped.candidate_ids) == {"1", "2"}


def test_cluster_candidates_cluster_mode_none_returns_one_cluster_per_candidate():
    candidates = [
        _candidate("1", "Apple unveils new iPhone 17"),
        _candidate("2", "Apple unveils the new iPhone 17"),
    ]
    clusters = cluster_candidates(candidates, _plan(cluster_mode="none"))
    assert len(clusters) == 2
    for cluster in clusters:
        assert cluster.candidate_ids == cluster.representative_ids


def test_cluster_candidates_non_clusterable_intent_returns_singleton_clusters():
    candidates = [
        _candidate("1", "Apple unveils new iPhone 17"),
        _candidate("2", "Apple unveils the new iPhone 17"),
    ]
    clusters = cluster_candidates(candidates, _plan(intent="factual"))
    assert len(clusters) == 2
    assert all(len(c.candidate_ids) == 1 for c in clusters)
