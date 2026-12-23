# inya.tv

Social media content pipeline for inya.tv, built as a set of Claude Code
skills under `.agents/skills/`, each symlinked into `.claude/skills/` so
Claude Code discovers and loads it.

## Skills

- **build-up-shorts** — makes "build-up" 3D explainer Reels/Shorts in the
  style reverse-engineered from @codebruh_: a creature or machine starts
  with the dumbest possible setup, and each specific visual failure forces
  one smart fix, added to one continuous toon-outlined 3D world, until the
  ending reverses, loops or closes the system. Driven by
  [`.agents/skills/build-up-shorts/SKILL.md`](.agents/skills/build-up-shorts/SKILL.md),
  which runs the full pipeline: idea scoring, script, voiceover
  (Chatterbox/ElevenLabs/Google AI Studio), HyperFrames/Three.js scene
  build, camera and graphics passes, music/SFX, snapshot review, and
  render. First-party — built in this repo, not vendored.
- More skills (e.g. an image generator) land here as they're built.

Two more skills are vendored alongside it (tracked via `skills-lock.json`,
pinned to a commit/hash per skill):

- **last30days** (`.agents/skills/last30days/`) — researches a topic over
  the last 30 days across Reddit, X, job boards, patents, podcasts, news
  and more, and writes a briefing. Backed by the `src/research/` subsystem
  (~150 files: per-source scrapers, auth/cookie extraction, synthesis and
  storage) and `scripts/research.py`, `doctor.py`, `health.py`, and the
  other research-specific scripts.
- **carousel-creator** (`.agents/skills/carousel-creator/`) — plans,
  renders and posts Instagram carousels via WoopSocial.
- **ig-caption** (`.agents/skills/ig-caption/`) — writes and lints the
  Instagram caption; `build-up-shorts` calls it at the delivery step.

## Layout

- `.agents/skills/<name>/` — each skill: its `SKILL.md` and anything
  specific to it (`build-up-shorts` keeps its `references/` here:
  `story-formula.md`, `visual-system.md`, `camera-direction.md`,
  `graphics-library.md`, `voice.md`, `engine-map.md`). `.claude/skills/`
  holds a symlink to each, for Claude Code's skill loader.
- `.claude/agents/` — subagents shared across skills' pipelines
  (`beat-sheet-planner`, `fact-checker`, `scene-builder`,
  `snapshot-reviewer`).
- `scripts/`, `assets/` — shared infrastructure any skill can use: scripts
  (`setup_chatterbox.sh`, `test_chatterbox.sh`, `cut_gaps.py`,
  `voice_boost.py`, `find_music.py`, `find_sound.py`,
  `render_progress.sh`), and shared assets (fonts, the shipped example
  engine in `.agents/skills/build-up-shorts/examples/baby-bird/`, `assets/engine/`).
- `docs/research/build-up-shorts/` — reverse-engineering notes and the
  idea-scoring playbook. `docs/Resource.md` — curated external Three.js/
  HyperFrames resources.
- `productions/<date>-<slug>/` — one folder per piece of content: script,
  beats, facts, deliverables (`<Title>.mp4`, `caption.txt`), and `work/`
  (intermediate scene, voice, music, sfx, render output). Not committed —
  see `.gitignore`.

## Requirements

Node (`npx hyperframes`), Python 3, ffmpeg, and either the free CC0
music/SFX scripts or the Epidemic Sound connector, plus Chatterbox (local
TTS, default) or the ElevenLabs connector / Google AI Studio for voice.

## Usage

Ask Claude Code for a reel topic (e.g. "make a baby squirrel build-up
short"); the `build-up-shorts` skill triggers automatically and walks the
pipeline end to end, landing the finished `.mp4` and caption in a new
`productions/<date>-<slug>/` folder.
