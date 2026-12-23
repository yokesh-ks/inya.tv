"""Module destination map for the last30days -> src/research migration.

MODULE_MAP keys are old module names as they exist under
`.agents/skills/last30days/scripts/lib/` (job_boards/ submodules are keyed
as `job_boards.<name>`), values are the new absolute dotted destination
under `src.research`.

SETUP_SCRIPTS and TOP_LEVEL_MODULES are modules that do NOT go into
MODULE_MAP: SETUP_SCRIPTS move to repo-root `scripts/`, TOP_LEVEL_MODULES
stay as loose files directly under `src/research/` (they already live at
`.agents/skills/last30days/scripts/`, not under `lib/`).

`lib/vendor/` (the bird-search JS tool) is excluded entirely; it moves to
`assets/vendor/bird-search/` in a separate task.
"""

from __future__ import annotations

_SOURCES = {
    # reddit
    "reddit": "reddit",
    "reddit_arctic": "reddit_arctic",
    "reddit_discover": "reddit_discover",
    "reddit_enrich": "reddit_enrich",
    "reddit_envelope": "reddit_envelope",
    "reddit_health": "reddit_health",
    "reddit_hydrate": "reddit_hydrate",
    "reddit_keyless": "reddit_keyless",
    "reddit_listing": "reddit_listing",
    "reddit_public": "reddit_public",
    "reddit_refs": "reddit_refs",
    "reddit_search": "reddit_search",
    "reddit_session": "reddit_session",
    "reddit_shreddit": "reddit_shreddit",
    # x / twitter
    "x_api": "x_api",
    "x_envelope": "x_envelope",
    "x_judge": "x_judge",
    "bird_x": "bird_x",
    "xai_x": "xai_x",
    "xquik": "xquik",
    "xurl_x": "xurl_x",
    "grok_x": "grok_x",
    # other platform fetchers
    "bluesky": "bluesky",
    "threads": "threads",
    "tiktok": "tiktok",
    "youtube_yt": "youtube_yt",
    "instagram": "instagram",
    "linkedin": "linkedin",
    "pinterest": "pinterest",
    "truthsocial": "truthsocial",
    "xiaohongshu_api": "xiaohongshu_api",
    "digg": "digg",
    "devto": "devto",
    "v2ex": "v2ex",
    "juejin": "juejin",
    "hackernews": "hackernews",
    "stocktwits": "stocktwits",
    "trustpilot": "trustpilot",
    "techmeme": "techmeme",
    "trendshift": "trendshift",
    "news_rss": "news_rss",
    "podcasts": "podcasts",
    "yahoo_finance": "yahoo_finance",
    "fxmacrodata": "fxmacrodata",
    "polymarket": "polymarket",
    "patents": "patents",
    "patent_digest": "patent_digest",
    "amazon": "amazon",
    "arxiv": "arxiv",
    "corpus": "corpus",
    "dripstack": "dripstack",
    "deepline": "deepline",
    "treg": "treg",
    "github": "github",
    "meta_ads": "meta_ads",
    "telegram": "telegram",
    "shortform_envelope": "shortform_envelope",
    "shortform_oss": "shortform_oss",
    # person
    "person": "person",
    "person_background": "person_background",
    "person_linkedin": "person_linkedin",
    "person_privacy": "person_privacy",
    # jobs
    "employer_site": "employer_site",
    "jobs": "jobs",
    "jobs_digest": "jobs_digest",
    "jobs_story": "jobs_story",
    "jobs_teams": "jobs_teams",
    "hiring_signals": "hiring_signals",
}

_SOURCES_JOB_BOARDS = {
    "job_boards.__init__": "job_boards.__init__",
    "job_boards.detect": "job_boards.detect",
    "job_boards.google": "job_boards.google",
    "job_boards.ibm": "job_boards.ibm",
    "job_boards.jibe": "job_boards.jibe",
    "job_boards.kula": "job_boards.kula",
    "job_boards.oracle": "job_boards.oracle",
    "job_boards.phenom": "job_boards.phenom",
    "job_boards.robots": "job_boards.robots",
    "job_boards.sitemap": "job_boards.sitemap",
    "job_boards.talentbrew": "job_boards.talentbrew",
}

_SYNTHESIS = {
    "rerank": "rerank",
    "relevance": "relevance",
    "cluster": "cluster",
    "cluster_diversity": "cluster_diversity",
    "dedupe": "dedupe",
    "fusion": "fusion",
    "topic_shape": "topic_shape",
    "quality_nudge": "quality_nudge",
    "freshness": "freshness",
    "signals": "signals",
    "grounding": "grounding",
    "prescriptions": "prescriptions",
    "registers": "registers",
}

_AUTH = {
    "agentcookie": "agentcookie",
    "auth_safety": "auth_safety",
    "chrome_cookies": "chrome_cookies",
    "chrome_cdp": "chrome_cdp",
    "safari_cookies": "safari_cookies",
    "cookie_extract": "cookie_extract",
    "cookie_paths": "cookie_paths",
    "permission_preflight": "permission_preflight",
    "preflight": "preflight",
    "grok_audit": "grok_audit",
    "private_files": "private_files",
}

_STORAGE = {
    "sqlite_snapshot": "sqlite_snapshot",
    "library": "library",
    "library_index": "library_index",
    "html_render": "html_render",
    "html_publish": "html_publish",
    "render": "render",
    "captions": "captions",
    "brief_capture": "brief_capture",
    "discovery_handoff": "discovery_handoff",
    "feed": "feed",
    "transcript_harvest": "transcript_harvest",
}

_NET = {
    "http": "http",
    "bounded_get": "bounded_get",
    "proxy": "proxy",
    "public_host": "public_host",
    "web_fetch_keyless": "web_fetch_keyless",
    "web_search_keyless": "web_search_keyless",
    "parallel_mcp": "parallel_mcp",
    "perplexity": "perplexity",
    "brightdata": "brightdata",
    "providers": "providers",
    "hosted": "hosted",
    "fetch_memo": "fetch_memo",
}

_UTILS = {
    "dates": "dates",
    "normalize": "normalize",
    "log": "log",
    "ui": "ui",
    "subproc": "subproc",
    "env": "env",
    "schema": "schema",
    "query": "query",
    "resolve": "resolve",
    "skill_meta": "skill_meta",
    "usage": "usage",
    "cjk": "cjk",
    "snippet": "snippet",
    "company_names": "company_names",
    "company_resolve": "company_resolve",
    "entity_extract": "entity_extract",
    "categories": "categories",
    # remaining grab-bag utility files not explicitly named by the spec
    "backends": "backends",
    "competitors": "competitors",
    "fanout": "fanout",
    "pipeline": "pipeline",
    "planner": "planner",
    "report_checklist": "report_checklist",
    "rust_accel": "rust_accel",
    "transcribe": "transcribe",
    "windows_job": "windows_job",
    "job_boilerplate": "job_boilerplate",
}

_DOMAIN_TABLES = {
    "sources": _SOURCES,
    "synthesis": _SYNTHESIS,
    "auth": _AUTH,
    "storage": _STORAGE,
    "net": _NET,
    "utils": _UTILS,
}

MODULE_MAP: dict[str, str] = {}
for _domain, _table in _DOMAIN_TABLES.items():
    for _old_name, _new_stem in _table.items():
        MODULE_MAP[_old_name] = f"src.research.{_domain}.{_new_stem}"

for _old_name, _new_stem in _SOURCES_JOB_BOARDS.items():
    MODULE_MAP[_old_name] = f"src.research.sources.{_new_stem}"

# Bare "job_boards" (not "job_boards.<submodule>") is used when a file
# outside the subpackage imports one of its submodules through the
# subpackage name, e.g. `from .job_boards import detect as board_detect`.
MODULE_MAP["job_boards"] = "src.research.sources.job_boards"

# The lib-root __init__.py becomes the src.research package root itself
# (src/research/__init__.py), not a file inside any domain subfolder -- it
# is not part of the generic per-domain loop above.
MODULE_MAP["__init__"] = "src.research"

del _domain, _table, _old_name, _new_stem

SETUP_SCRIPTS: set[str] = {
    "setup_wizard",
    "doctor",
    "health",
    "hook_installer",
}

TOP_LEVEL_MODULES: set[str] = {
    "briefing",
    "store",
    "watchlist",
    "box_chrome_login",
    "capture_brief_hook",
}
