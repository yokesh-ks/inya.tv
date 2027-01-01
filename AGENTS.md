# inya.tv

Social media content pipeline for inya.tv, built as a set of skills that live
under `.agents/skills/`, each producing a specific kind of content end to
end. Every skill there is symlinked into `.claude/skills/` so Claude Code
discovers and loads it.

No skill in this repo posts, uploads or schedules anything on any platform, and none depends
on a paid or third-party API. Every pipeline ends at a finished, reviewable package in
`productions/<date>-<slug>/`; the user always posts it themselves, then feeds the results back
by hand for the next cycle.

## How to work

- Work from the goal, its reasons and the completion criteria. Follow fixed steps only where the order matters.
- Check finished work once against the completion criteria. Don't review every tool call or re-check what is already verified.
- Don't write out your reasoning.
- Use general tools such as the shell or SQL. Keep a narrow tool only if it enforces a boundary.
- Delegate to a sub-agent only when it's worthwhile.
- Plan around the real token and time limits. Don't stop while work is unfinished.
- Words such as IMPORTANT, MUST or "be extra careful" don't call for extra checks.

## Writing

Everything an agent writes for a person to read goes through the humanizer skill
before it is delivered: replies, docs, narration, captions, YouTube text,
articles and facts notes. Agents without the Skill tool read
`.agents/skills/humanizer/SKILL.md` and apply it. Don't change code, commands,
quotes, numbers or hedges. Where a skill or format sets its own rules (length,
hashtags, British English), those win.

## Skills

- **build-up-shorts** (`.agents/skills/build-up-shorts/SKILL.md`, symlinked
  at `.claude/skills/build-up-shorts`) — turns a subject into a finished
  "build-up" 3D explainer Reel/Short in the @codebruh_ format (0 to 85M
  plays in 16 days). See that file for the full pipeline, requirements and
  review checklist. First-party: built in this repo, not vendored.
- **yt-shorts-description** (`.agents/skills/yt-shorts-description/SKILL.md`) —
  writes a finished production's YouTube Shorts title and description to
  `youtube.txt`, with a local limit check. `build-up-shorts` runs it at the
  delivery step. First-party.
- **first-comment** (`.agents/skills/first-comment/SKILL.md`) — writes a
  production's `comment.txt`, the comment the user posts and pins, with a local
  length and bait check. `build-up-shorts` runs it at the delivery step.
  Research in its `references/research.md`. First-party.
- **inya-cycle** (`.agents/skills/inya-cycle/SKILL.md`) — InyaTv's weekly
  cross-platform control room: decides what gets made next for YouTube
  (`@inya-tv`) and Instagram (`@inya.tv`) together, routes each piece to the
  skill that makes it, and folds last cycle's results (the user's own
  numbers) back into the decision. Routes, never makes anything itself.
  First-party. State at `state/social/` (`week.md`, `results.md`).
- **web-article** (`.agents/skills/web-article/SKILL.md`) — turns a finished
  production into a draft article on the website (`apps/web`): text from the
  production's `narration.md` and `facts.md`, a cartoon, the 1200x630 link
  preview picture and the next free publish date. The `article-writer` agent
  runs it as the last step of `build-up-shorts`. Stays `draft: true` until the
  user approves it. First-party.
- More skills (e.g. an image generator) land here as they're built.

### Vendored skills (`.agents/skills/`)

Alongside the first-party skills, `.agents/skills/` also holds third-party skills pulled in
from upstream. Some are adapted from the original — each one below says exactly what changed,
always in the same direction: strip the posting step, strip any paid/third-party API, redirect
state files into the repo:

- **find-skills** (`.agents/skills/find-skills/SKILL.md`) — searches the open
  skills ecosystem (skills.sh) and installs a skill with the `npx skills` CLI,
  only after the user confirms. Vendored from `vercel-labs/skills` (MIT), used
  unmodified.
- **agent-browser** — drives a real Chrome from the command line. From
  `vercel-labs/agent-browser` (Apache 2.0). Needs `npm i -g agent-browser`.
  Changed: cloud-browser (paid) entries and the "prefer over built-in tools"
  line removed; a no-posting rule added.
- **grill-me** and **grilling** — interviews you about a plan until nothing is
  left open; `/grill-me` calls `grilling`. From `mattpocock/skills` (MIT),
  unmodified.
- **frontend-design** — design guidance for new UI such as `apps/web`. From
  `anthropics/skills` (Apache 2.0), unmodified.
- **humanizer** (`.agents/skills/humanizer/SKILL.md`) — rewrites AI-sounding
  prose without changing what it says. From `blader/humanizer` v5.0.2 (MIT),
  unmodified. Applies to all writing; see "Writing" above.
- **hyperframes**, **hyperframes-cli**, **hyperframes-registry** — HTML to
  video. From `heygen-com/hyperframes` v0.10.41. Changed: cloud-render
  references left out; `publish`, `cloud`, `lambda`, `cloudrun` and usage
  notes are not to be used. A copy in `~/.claude/skills` takes precedence.
- **last30days** (`.agents/skills/last30days/SKILL.md`) — researches a topic
  over the last 30 days across many source types (Reddit, X, job boards,
  patents, podcasts, news, etc.) and writes a briefing; forked from
  `mvanhorn/last30days-skill`. Backed by the `src/research/` subsystem and
  several `scripts/` entries — see "Research pipeline" below.
- **ig-carousel** (`.agents/skills/ig-carousel/SKILL.md`) — plans, writes
  and renders Instagram carousels, then delivers the finished slides and
  caption to `output-carousel/<date>-<slug>/`, as 3D scenes in the reel style; adapted from
  `social-media-skills/instagram-carousel-skill` — the original's
  WoopSocial upload step is removed entirely, not merely disabled.
- **ig-caption** (`.agents/skills/ig-caption/SKILL.md`) — writes and lints
  the Instagram caption (the visible-before-"...more" line, the one ask,
  search terms, up to five hashtags) with `scripts/caption.py`; vendored from
  `Jakeschincariol/instagram-agent-skill`. **`build-up-shorts`** invokes it
  at the delivery step instead of writing `caption.txt` freehand. Changed
  here: the comment-keyword ask is removed and the linter fails engagement
  bait (see `docs/policies/`).
- **ig-plan** (`.agents/skills/ig-plan/SKILL.md`) — the Instagram-side
  weekly control room `inya-cycle` calls: what to post, which format, when,
  who to engage with. Vendored from `Jakeschincariol/instagram-agent-skill`;
  state redirected from `~/.claude/instagram/` to repo-local
  `state/instagram/`.
- **ig-audit** (`.agents/skills/ig-audit/SKILL.md`) — post-mortem on
  InyaTv's own past Instagram posts (outlier multiple against the account's
  own median, hold-at-3s, non-follower reach), from numbers the user pastes
  in. Vendored from `Jakeschincariol/instagram-agent-skill`; same state
  redirect as `ig-plan`.
- **ig-viral** (`.agents/skills/ig-viral/SKILL.md`) — turns reels the user
  has browsed to by hand into a swipe file: ranked by multiple over each
  account's own median, hook formula named. Reads, never scrapes or logs
  in anywhere. Vendored from `Jakeschincariol/instagram-agent-skill`; same
  state redirect.
- **youtube-skill** (`.agents/skills/youtube-skill/SKILL.md`) — packages a
  finished video for YouTube: transcribes it locally, finds the real search
  phrase, writes titles/description/chapters/tags, renders thumbnail
  options, and delivers everything to `productions/<date>-<slug>/` for the
  user to upload by hand. Adapted from `social-media-skills/youtube-skill`
  — the WoopSocial upload step and the optional Groq/OpenAI/YouTube-Data-API
  paths are removed entirely; transcription is local-only (`faster-whisper`
  or an existing transcript) and the search-phrase step uses YouTube's free,
  keyless autocomplete only.

## 3D asset library (`assets/toon3d`)

InyaTv's own toon 3D models as `.glb` files (built from `source/` by `export.py`), with
real-world colours. Productions load them with `@toon3d/core/Model.jsx` (React Three Fiber); `assets/toon3d/README.md` has the catalogue and how to add one. Use these
before building a new model, and keep reusable models there, not inside a production. Install
once with `npm ci --prefix assets/toon3d`.

## Website (`apps/web`)

The public inya.tv site: a fresh Astro site (Tailwind 4, shadcn/ui components restyled in
`src/components/ui/`) whose one job is sending visitors to the inya.tv Instagram. Static, no
client framework code. Run `npm ci`, then `npm run dev`, `npm run check` or `npm run build` in
`apps/web`. Hosting is Cloudflare Pages, connected to this repo from the Cloudflare dashboard:
root directory `apps/web`, build command `npm run build`, output directory `dist`, production
branch `main`. Nothing in this repo deploys it.

- **One article per reel** in `stories/<slug>.mdx` at the repo root (`.md` works too). Fields are
  documented in `src/content.config.ts`. Facts come from the production's `facts.md`, with its
  hedges kept, and every article lists its sources.
- **`pubDate` decides what is live.** Write it with the India offset
  (`2026-12-26T08:00:00+05:30`). A build includes only articles whose time has passed: the newest
  is the home page hero (its `hook` and `scene`), the rest are the list below. Rebuild after a
  reel goes out. `npm run dev` also shows upcoming articles.
- **`reelUrl`** is the reel's own Instagram link. Until it is set, buttons go to the profile.
- **Cartoons** live in `src/components/scenes/`. Add a new one to `names.ts` and `index.ts`;
  `<Stage part={n} />` in an article marks where part `n` appears.
- **Link preview pictures** are 1200x630 PNGs in `public/og/`, set with `ogImage`. They are
  photographed from `src/pages/og/[id].astro`, a page that exists only in `npm run dev`, by the
  `web-article` skill's `shots.mjs`.
- The domain and Instagram address are set once, in `src/config/site.ts`.

## Shared infrastructure

Used by any skill in this repo, always invoked relative to the repo root:

- `scripts/` — audio/video helpers (`cut_gaps.py`, `voice_boost.py`,
  `find_music.py`, `find_sound.py`, `render_progress.sh`, Chatterbox
  setup/test scripts).
- `docs/research/build-up-shorts/` — reverse-engineering notes on source formats.
- `assets/` — shared fonts and example render engines (`youtube-skill`'s
  thumbnail renderer uses `assets/fonts/Inter.ttf` and the Poppins files
  there, moved in from the skill's own folder since `Inter.ttf` was already
  shared with `build-up-shorts`).
- `models/` — shared model files (currently the YuNet face-detection ONNX
  model `youtube-skill`'s thumbnail scoring uses, with its license).
- `scripts/check_setup.py` — `youtube-skill`'s machine-readiness check
  (ffmpeg, Pillow, transcription route), kept at the repo root alongside
  the other setup/check scripts rather than inside the skill folder.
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
- `scripts/verify_v3.py` — verification tooling for the research-storage
  migration.
- `scripts/reddit_canary.py`, `x_lane_parity.py`, `test_device_auth.py`,
  `setup_wizard.py` — source-specific canaries/parity checks and
  first-run auth setup.
