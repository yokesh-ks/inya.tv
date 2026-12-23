# Reorganize last30days into src/research (+ scripts/ + assets/)

## Intent and why

The `last30days` skill (vendored from `mvanhorn/last30days-skill` via
`skills-lock.json`) keeps its logic as 147 flat Python files in
`.agents/skills/last30days/scripts/lib/`, plus one non-Python vendored
package (`lib/vendor/bird-search`, a JS tool). This is hard to navigate and
sits apart from the repo's established convention: `build-up-shorts`
already splits its own code into a top-level `src/` (library code, with
`tests/` per module) and `scripts/` (thin CLI entry points / shell
scripts), with shared bundled tools living in top-level `assets/`.

This reorg brings `last30days`'s code into that same convention, gives it
room to grow, and adds the unit test coverage it currently lacks. It is
scoped to *organizing the existing code* — it does not rename the skill,
build a shared "research service" other skills call into, or build a
research→content pipeline. Those were raised and explicitly deferred to
later, separate efforts.

## Goals

- Move the skill's Python logic from `.agents/skills/last30days/scripts/lib/`
  into `src/research/`, grouped by domain, following the existing
  `src/{audio,common,music,sound}/` pattern (one folder per concern, each
  with its own `tests/`).
- Move setup/ops tooling (`setup_wizard.py`, `doctor.py`, `health.py`,
  `hook_installer.py`) and the skill's dev/test scripts and shell scripts
  into the repo-root `scripts/` folder, alongside `build-up-shorts`'s
  existing entries there.
- Move the non-Python vendored tool (`lib/vendor/bird-search`) into the
  repo-root `assets/vendor/bird-search/`, alongside `assets/engine/` and
  `assets/fonts/`.
- Add unit tests for the moved modules (this skill currently has none in
  the repo's test sense — it ships its own `verify_v3.py` /
  `test-v1-vs-v2.sh` style scripts, which are being kept as dev scripts,
  not replaced).
- Update every place that assumes the old paths: `SKILL.md`'s bootstrap
  prose and `metadata.files` glob, `.skillignore`, `build-skill.sh`,
  `hook_installer.py`'s path-segment check, and any internal
  `from lib.X import Y` style imports.

## Non-goals

- Renaming the skill (`last30days` → `research` or similar).
- Building a shared service/daemon other skills call into.
- Building a research → content-creation pipeline.
- Changing the skill's external behavior, CLI flags, or output format.

## Anti-goals (would make this a failure even if "done")

- Breaking the skill at runtime (a real topic query must still work
  end-to-end after the move).
- Silently losing the ability to tell what diverged from upstream
  (`mvanhorn/last30days-skill`) — `skills-lock.json`'s hash for
  `last30days` will no longer match after this change, and that's
  accepted, not accidental.

## Constraints

- `src/` already holds `build-up-shorts`'s own packages
  (`audio/common/music/sound`); the new code must not collide with those
  names or imports. It goes in `src/research/`, not flattened alongside them.
- `src/research/` must not contain a subfolder also named `research`
  (naming collision with the package itself) — the ranking/synthesis group
  is named `synthesis/`, not `research/`.
- `last30days` is **monorepo-only** going forward — confirmed during builder
  check. It is not required to remain independently distributable/
  installable as a standalone skill package outside this repo. No
  repackaging step is in scope. `build-skill.sh`'s existing call to
  `$REPO_ROOT/scripts/build_skill.py` (a file that does not exist anywhere
  in this repo, confirmed during builder check) is pre-existing dead code,
  not something this reorg needs to fix or restore — it moves to
  repo-root `scripts/` as-is (Task 7) and stays unfixed.
- `skills-lock.json` tracks `last30days` against an upstream commit hash;
  this change diverges from it. Confirmed during builder check: the entry
  gets explicitly annotated as a fork (not left to silently look
  synced) — see Task 9 in the plan.
- Several modules locate sibling resources via hardcoded
  `Path(__file__)`-relative parent-walks rather than package imports
  (found during builder check: `bird_x.py`'s lookup of
  `vendor/bird-search/bird-search.mjs` as a sibling path, `rust_accel.py`'s
  depth-coded walk to the skill root for `SKILL.md`/`.claude-plugin/plugin.json`
  and a `.version` stamp, and `sys.path` inserts in `bounded_get.py` and
  `shortform_oss.py`). These are not caught by the import-rewrite (which
  only handles `from . import` statements) and must be audited and
  re-derived for the new paths as part of the migration — this directly
  serves the anti-goal below (a real topic query must still work after
  the move), so it's in scope even though the import-rewrite tooling
  doesn't cover it automatically.

## Approaches considered

1. **Leave `lib/` flat, add a local index/map doc instead of moving files.**
   Zero migration risk, stays mergeable with upstream, but doesn't fix the
   navigation problem — the files stay exactly where they are.
2. **Reorganize in place, inside the skill's own folder** (`scripts/lib/`
   split into domain subfolders, no repo-root involvement). Safer/simpler
   path rewiring, but doesn't match the `src/` + `scripts/` + `assets/`
   convention the rest of the repo already uses, and doesn't give other
   skills an obvious place to find this code later if that's ever wanted.
3. **Move into the repo-root `src/` + `scripts/` + `assets/` convention**
   (this design). More files to touch and more manifest updates, but
   matches how `build-up-shorts` is already organized, and leaves the door
   open (without committing to it now) for the deferred "shared service"
   idea later.

**Decided: approach 3**, with the specific folder grouping below, reached
over several rounds of discussion in this conversation.

## The design

### `src/research/` (new)

```
src/research/
├── __init__.py
├── briefing.py  store.py  watchlist.py
├── box_chrome_login.py  capture_brief_hook.py
├── sources/            # every platform fetcher: reddit_*.py (13 files),
│   ├── __init__.py     # x_*.py/bird_x.py/xai_x.py (7 files), bluesky.py,
│   ├── job_boards/     # threads.py, tiktok.py, youtube_yt.py, instagram.py,
│   │   (unchanged      # linkedin.py, pinterest.py, truthsocial.py,
│   │   subfolder)      # xiaohongshu_api.py, digg.py, devto.py, v2ex.py,
│   │                   # juejin.py, hackernews.py, stocktwits.py,
│   │                   # trustpilot.py, techmeme.py, trendshift.py,
│   │                   # news_rss.py, podcasts.py, yahoo_finance.py,
│   │                   # fxmacrodata.py, polymarket.py, patents.py,
│   │                   # patent_digest.py, person*.py, employer_site.py,
│   │                   # jobs*.py, hiring_signals.py
│   └── tests/
├── synthesis/           # synthesis.py, rerank.py, relevance.py, cluster.py,
│   └── tests/           # cluster_diversity.py, dedupe.py, fusion.py,
│                        # topic_shape.py, quality_nudge.py, freshness.py,
│                        # signals.py, grounding.py
├── auth/                # agentcookie.py, auth_safety.py, chrome_cookies.py,
│   └── tests/           # safari_cookies.py, cookie_extract.py,
│                        # cookie_paths.py, permission_preflight.py,
│                        # preflight.py
├── storage/             # sqlite_snapshot.py, library.py, library_index.py,
│   └── tests/           # html_render.py, html_publish.py, render.py,
│                        # captions.py
├── net/                 # http.py, bounded_get.py, proxy.py,
│   └── tests/           # public_host.py, web_fetch_keyless.py,
│                        # web_search_keyless.py, parallel_mcp.py,
│                        # perplexity.py
└── utils/               # dates.py, normalize.py, log.py, ui.py, subproc.py,
    └── tests/           # env.py, schema.py, query.py, resolve.py,
                         # skill_meta.py, usage.py, cjk.py, snippet.py,
                         # company_names.py, company_resolve.py,
                         # entity_extract.py, categories.py, and remaining
                         # grab-bag utility files
```

No `vendor/` and no `setup/` under `src/research/` — see below.

### `scripts/` (repo root) — additions

```
scripts/
├── research.py              # was last30days.py — thin CLI entry point,
│                             # imports from src.research
├── setup_wizard.py          # moved from scripts/lib (was setup logic)
├── doctor.py
├── health.py
├── hook_installer.py
├── build-skill.sh
├── compare.sh
├── run-python.sh
├── setup-keychain.sh
├── setup-pass.sh
├── test-v1-vs-v2.sh
├── verify_v3.py
├── test_device_auth.py
├── evaluate_search_quality.py
├── reddit_canary.py
└── x_lane_parity.py
```
(`build-up-shorts`'s existing `scripts/` entries are untouched.)

### `assets/` (repo root) — addition

```
assets/
└── vendor/
    └── bird-search/          # moved from scripts/lib/vendor/bird-search
        ├── LICENSE
        ├── bird-search.mjs
        ├── lib/
        └── package.json
```

### Unit testing

Each new `src/research/<domain>/tests/` directory gets real unit tests
(pytest, matching `src/audio/tests/` etc.'s existing style), not just the
skill's pre-existing `verify_v3.py`/`test-v1-vs-v2.sh` scripts (which stay
as dev scripts in `scripts/`, unchanged in purpose). Coverage priority,
given no prior tests exist for this code:
1. `synthesis/` — ranking/dedup/cluster logic is pure-function-shaped and
   highest-value to protect against regressions during the file moves.
2. `utils/` — small, pure, easy to test, high reuse.
3. `sources/` — thinner coverage; most of these hit real network APIs, so
   tests focus on parsing/normalization logic with mocked responses, not
   live calls.
4. `auth/`, `storage/`, `net/` — tests around the parts that don't require
   live credentials or a live cookie store.

## What's left to the builder

- Exact file→subfolder assignment for the ~15 "remaining grab-bag utility
  files" in `utils/` not explicitly named above — use judgment grouping by
  what each file actually does, consistent with the other domains' naming.
- Exact import-rewrite mechanics (scripted rename vs. manual) — builder's
  call, as long as `scripts/verify_v3.py` and `scripts/test-v1-vs-v2.sh`
  pass against the new layout afterward.
- Whether `research.py`'s CLI wrapper re-exports everything verbatim or
  only what's needed to run the engine — builder's call, matching how
  `scripts/cut_gaps.py` wraps `src.audio.gap_cutter` today.
- Mocking strategy/framework choice for `sources/` tests (e.g. `responses`,
  `unittest.mock`) — match whatever `src/audio/tests/` or
  `src/common/tests/` already use, if they establish a convention.
