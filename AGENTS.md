# inya.tv

Social media content pipeline for inya.tv. Skills live under `.claude/skills/`,
each one producing a specific kind of content end to end.

## Skills

- **build-up-shorts** (`.claude/skills/build-up-shorts/SKILL.md`) — turns a
  subject into a finished "build-up" 3D explainer Reel/Short in the
  @codebruh_ format (0 to 85M plays in 16 days). See that file for the full
  pipeline, requirements and review checklist.
- More skills (e.g. an image generator) land here as they're built.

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
