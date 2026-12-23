# inya.tv

Social media content pipeline for inya.tv, built as a set of skills that live
under `.agents/skills/`, each producing a specific kind of content end to
end. Every skill there is symlinked into `.claude/skills/` so Claude Code
discovers and loads it.

## Skills

- **build-up-shorts** (`.agents/skills/build-up-shorts/SKILL.md`, symlinked
  at `.claude/skills/build-up-shorts`) — turns a subject into a finished
  "build-up" 3D explainer Reel/Short in the @codebruh_ format (0 to 85M
  plays in 16 days). See that file for the full pipeline, requirements and
  review checklist. First-party: built in this repo, not vendored.
- More skills (e.g. an image generator) land here as they're built.

### Vendored skills (`.agents/skills/`)

Alongside `build-up-shorts`, `.agents/skills/` also holds third-party skills
pulled in via `skills-lock.json` (pinned to a commit/hash per skill, so
updates are deliberate, not silent):

- **last30days** (`.agents/skills/last30days/SKILL.md`) — researches a topic
  over the last 30 days across many source types (Reddit, X, job boards,
  patents, podcasts, news, etc.) and writes a briefing; forked from
  `mvanhorn/last30days-skill`. Backed by the `src/research/` subsystem and
  several `scripts/` entries — see "Research pipeline" below.
- **carousel-creator** (`.agents/skills/carousel-creator/SKILL.md`) — plans,
  writes, renders and posts Instagram carousels via WoopSocial; vendored
  from `social-media-skills/instagram-carousel-skill` (listed in
  `skills-lock.json` under that name).
- **ig-caption** (`.agents/skills/ig-caption/SKILL.md`) — writes and lints
  the Instagram caption (the visible-before-"...more" line, the one ask,
  search terms, up to five hashtags) with `scripts/caption.py`; vendored from
  `Jakeschincariol/instagram-agent-skill`. **`build-up-shorts`** invokes it
  at the delivery step instead of writing `caption.txt` freehand.

## Shared infrastructure

Used by any skill in this repo, always invoked relative to the repo root:

- `scripts/` — audio/video helpers (`cut_gaps.py`, `voice_boost.py`,
  `find_music.py`, `find_sound.py`, `render_progress.sh`, Chatterbox
  setup/test scripts).
- `docs/research/build-up-shorts/` — reverse-engineering notes on source formats.
- `assets/` — shared fonts and example render engines.
- `productions/` — one folder per finished piece of content (not committed —
  see `.gitignore`).
- `.claude/agents/` — subagents any skill's pipeline can dispatch.

## Research pipeline (backs `last30days`)

`src/research/` (~150 files) and a matching set of `scripts/` entries exist
solely to back the `last30days` skill:

- `src/research/sources/` — one module per source (Reddit, X/Twitter,
  LinkedIn, job boards, patents, podcasts, news RSS, arXiv, Hacker News,
  Product Hunt-style trend sites, etc.), plus Reddit-specific variants
  (listing, hydrate, enrich, session, keyless) for resilience against
  auth/rate-limit changes.
- `src/research/auth/`, `src/research/net/` — cookie/session/auth extraction
  and networking helpers the sources share.
- `src/research/synthesis/`, `src/research/storage/` — dedupe, clustering,
  synthesis of raw source output into a briefing, and its rendering/storage.
- `src/research/briefing.py`, `store.py`, `watchlist.py`,
  `box_chrome_login.py`, `capture_brief_hook.py` — top-level briefing
  orchestration, persistence, watchlists, and browser-cookie capture.
- `scripts/research.py`, `doctor.py`, `health.py` — run research and
  diagnose/health-check broken sources (the `last30days` doctor mode).
- `scripts/migrate_research/`, `verify_v3.py` — one-off and verification
  tooling for the research-storage migration.
- `scripts/reddit_canary.py`, `x_lane_parity.py`, `test_device_auth.py`,
  `setup_wizard.py` — source-specific canaries/parity checks and
  first-run auth setup.
