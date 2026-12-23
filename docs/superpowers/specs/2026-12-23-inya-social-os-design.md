# InyaTv social content OS: vendor, adapt, orchestrate

## Intent and why

InyaTv (YouTube `@inya-tv`, Instagram `@inya.tv`) already has deep, first-party
tooling for *making* content (`build-up-shorts` for video, `ig-carousel` +
`ig-caption` for carousels) and for *researching* it (`last30days`). What's
missing is: a repeatable way to see what's actually working (optimize), a
weekly decision of what to make next across both platforms (orchestrate), and
a finished local package for YouTube uploads (publish prep). Rather than
building these from scratch, adapt proven open-source Claude skills that
already cover them, trimmed to this repo's two hard constraints.

## Constraints (non-negotiable, decided in conversation)

1. **No dependency on an external API or third-party service.** Not WoopSocial,
   not Groq/OpenAI for transcription, not a paid YouTube Data API key. If a
   vendored skill's default path calls one, cut that path — don't keep it
   behind an optional flag.
2. **No publish automation, anywhere.** Every skill ends at a finished,
   reviewable local package. The human posts it. This was true already for
   `build-up-shorts`; it extends to carousels and the new YouTube packaging.
3. **Match `build-up-shorts`'s production convention.** Every piece of content
   lives at `productions/<date>-<slug>/`: deliverables (what actually gets
   posted) at the top level, everything intermediate under `work/` (safe to
   delete once delivered), source markdown/JSON tracked in git, generated
   media gitignored (already the rule in `.gitignore`).

## Goals

- Vendor `ig-plan`, `ig-audit`, `ig-viral`, `ig-human` from
  `Jakeschincariol/instagram-agent-skill` as-is (they're already local-only,
  no network, no keys) under `.agents/skills/`, symlinked into
  `.claude/skills/`, recorded in `skills-lock.json` the same way `ig-caption`
  already is.
- Adapt `ig-carousel`: delete the WoopSocial surface entirely
  (`scripts/upload_parts.py`, `references/woopsocial.md`, and every posting
  step/claim in `SKILL.md`). Change its output location from wherever it
  writes today to `productions/<date>-<slug>/`, deliverables at top level,
  renderer intermediates under `work/`.
- Vendor + adapt `social-media-skills/youtube-skill`: delete the WoopSocial
  upload step and every optional paid-API path (Groq/OpenAI transcription,
  YouTube Data API ranking lookups). Keep only free-local transcription
  (`faster-whisper`, or reuse `build-up-shorts`'s own `transcript.json` when
  the video came from that pipeline) and local Pillow/opencv thumbnail
  scoring. Ends at a finished local package — title options, description,
  chapters, tags, thumbnails — under the same `productions/<date>-<slug>/`
  layout, for manual upload in YouTube Studio.
- New skill, first-party (`.agents/skills/inya-cycle/`, name open to a better
  one at build time): the weekly loop that's unique to running *two*
  platforms for *one* brand, which nothing vendored covers. It:
  1. Pulls research (`last30days` + the user's own pasted `ig-viral` swipe
     data) into one picture of what's working right now.
  2. Runs `ig-plan`'s decision logic across both platforms: what to make this
     week, which format, which platform, in what order.
  3. Routes each planned piece to `build-up-shorts` (video) or the adapted
     `ig-carousel` (carousel), and the adapted `youtube-skill` step for any
     video headed to YouTube.
  4. After the user manually posts and pastes back results from both
     platforms, runs an `ig-audit`-style pass (extended to accept YouTube's
     own analytics numbers, not just Instagram's) to steer next week's plan.

## Non-goals

- No actual posting/scheduling API integration for any platform.
- No comment/DM/story/reply automation (`ig-story`, `ig-comment`, `ig-reply`,
  `ig-dm` are not vendored — out of scope and Instagram's own Terms block
  real automation there anyway).
- No skills from `charlie947/social-media-skills` (LinkedIn-centric, nothing
  platform-relevant that isn't already covered here) or the 106-skill
  `social-media-skills/skills` meta-repo (lower-signal than the two
  standalone repos already chosen for this exact use case).

## Anti-goals

- Don't leave a WoopSocial/Groq/OpenAI/YouTube-Data-API call path "dormant"
  behind an env var or a flag as a convenience for later. If it's cut, the
  code and the docs referencing it are gone, not disabled.
- Don't let the new orchestration skill duplicate what `last30days`,
  `build-up-shorts`, or `ig-plan` already do — it routes and sequences; it
  doesn't re-implement research, scripting, or rendering.

## Approaches considered (decided in conversation)

- **Publish automation:** official platform APIs (YouTube Data API + Meta
  Graph API) vs. no automation vs. hybrid (YouTube automated, Instagram
  manual). **Decided: no automation at all**, for both platforms — simplest,
  zero account risk, matches `build-up-shorts`'s existing "you post it" model.
- **WoopSocial:** keep as the one external publish layer vs. remove entirely.
  **Decided: remove entirely**, repo-wide.
- **YouTube packaging:** defer to a later pass vs. build now. **Decided: now**,
  alongside the Instagram-side adaptations.

## What's left to the builder

- Where `ig-plan`/`ig-audit`/`ig-viral`/`ig-human`'s state files
  (`voice.md`, `swipe.md`, `log.md`) live in this repo — upstream defaults to
  `~/.claude/instagram/`, global and outside the repo. Decide whether InyaTv's
  files should instead live repo-local (e.g. under a new `state/instagram/`
  or similar, tracked in git like `productions/` source files) so the account
  context travels with the repo rather than the machine. Pick the
  repo-local option unless a global file already exists and is in use.
- Exact adaptation diff for `ig-carousel`'s `SKILL.md` and
  `scripts/render_carousel.py` call sites (the renderer itself already takes
  an `--out` path as a CLI arg, so this is a documentation/invocation change,
  not a rewrite of the renderer).
- Exact adaptation diff for `youtube-skill`'s SKILL.md and scripts: which
  files are deleted outright (upload step) vs. trimmed (transcription,
  search-phrase research — replace the optional YouTube Data API lookup with
  the agent doing its own research the way `last30days`/`ig-viral` already
  do, no key required).
- `inya-cycle`'s exact file layout, its own state file (what "this week's
  plan" and "last week's results" look like on disk), and its final name.
- Update `AGENTS.md` to document the new/adapted skills and the repo-local
  state file location once chosen, following the existing pattern for
  `last30days`/`ig-carousel`/`ig-caption`.
