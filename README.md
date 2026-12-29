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

- **inya-cycle** — InyaTv's weekly cross-platform control room: decides what
  gets made next for YouTube and Instagram together and routes each piece to
  the skill that makes it. Routes only, makes nothing itself. First-party.

No skill in this repo posts, uploads or schedules anything on any platform, and none depends on
a paid or third-party API — every pipeline ends at a finished package in
`productions/<date>-<slug>/` that the user posts themselves.

More skills are vendored from upstream alongside the first-party ones, some adapted (stripped
of any posting step or paid API, state redirected into the repo — see `AGENTS.md` for exactly
what changed in each):

- **last30days** (`.agents/skills/last30days/`) — researches a topic over
  the last 30 days across Reddit, X, job boards, patents, podcasts, news
  and more, and writes a briefing. Backed by the `src/research/` subsystem
  (~150 files: per-source scrapers, auth/cookie extraction, synthesis and
  storage) and `scripts/research.py`, `doctor.py`, `health.py`, and the
  other research-specific scripts.
- **ig-carousel** (`.agents/skills/ig-carousel/`) — plans, writes and
  renders Instagram carousels, delivering the finished slides and caption
  locally (adapted: no posting step).
- **ig-caption** (`.agents/skills/ig-caption/`) — writes and lints the
  Instagram caption; `build-up-shorts` calls it at the delivery step.
- **ig-plan** (`.agents/skills/ig-plan/`) — the Instagram-side weekly plan:
  what to post, which format, when.
- **ig-audit** (`.agents/skills/ig-audit/`) — post-mortem on InyaTv's own
  past Instagram posts, from numbers the user pastes in.
- **ig-viral** (`.agents/skills/ig-viral/`) — turns reels the user has
  browsed to into a ranked swipe file.
- **humanizer** (`.agents/skills/humanizer/`) — rewrites AI-sounding prose
  without changing what it says; applies to everything agents write.
- **youtube-skill** (`.agents/skills/youtube-skill/`) — packages a finished
  video for YouTube (title, description, chapters, tags, thumbnails,
  captions) and delivers it locally for the user to upload by hand
  (adapted: no upload step, no paid transcription/ranking API).

## Layout

- `.agents/skills/<name>/` — each skill: its `SKILL.md` and anything
  specific to it (`build-up-shorts` keeps its `references/` here:
  `story-formula.md`, `visual-system.md`, `camera-direction.md`,
  `graphics-library.md`, `voice.md`, `engine-map.md`). `.claude/skills/`
  holds a symlink to each, for Claude Code's skill loader.
- `apps/web/` — the public inya.tv site (Astro): a home page led by the
  newest reel and one article per reel. In that folder, `npm ci` then
  `npm run dev`. See `AGENTS.md` for how to add an article.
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
