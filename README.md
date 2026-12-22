# stackup-shorts

Makes "build-up" 3D explainer Reels/Shorts in the style reverse-engineered from
@codebruh_: a creature or machine starts with the dumbest possible setup, and
each specific visual failure forces one smart fix, added to one continuous
toon-outlined 3D world, until the ending reverses, loops or closes the system.

Driven by the `stackup-shorts` Claude Code skill in [AGENTS.md](AGENTS.md),
which runs the full pipeline: idea scoring, script, voiceover (Chatterbox/ElevenLabs/
Google AI Studio), HyperFrames/Three.js scene build, camera and graphics passes,
music/SFX, snapshot review, and render.

## Layout

- `AGENTS.md`, `references/`, `scripts/`, `research/`, `assets/` — the skill: references (`story-formula.md`, `visual-system.md`,
  `camera-direction.md`, `graphics-library.md`, `voice.md`, `engine-map.md`),
  scripts (`setup_chatterbox.sh`, `test_chatterbox.sh`, `cut_gaps.py`, `voice_boost.py`,
  `find_music.py`, `find_sound.py`, `render_progress.sh`), research notes, and the shipped example engine
  (`assets/example-baby-bird/`, `assets/engine/`).
- `.claude/agents/` — subagents used in the pipeline (`beat-sheet-planner`,
  `fact-checker`, `scene-builder`, `snapshot-reviewer`).
- `productions/<date>-<slug>/` — one folder per reel: script, beats, facts,
  deliverables (`<Title>.mp4`, `caption.txt`), and `work/` (intermediate scene,
  voice, music, sfx, render output). Not committed — see `.gitignore`.

## Requirements

Node (`npx hyperframes`), Python 3, ffmpeg, and either the free CC0 music/SFX
scripts or the Epidemic Sound connector, plus Chatterbox (local TTS, default)
or the ElevenLabs connector / Google AI Studio for voice.

## Usage

Ask Claude Code for a reel topic (e.g. "make a baby squirrel build-up short");
the skill triggers automatically and walks the pipeline end to end, landing the
finished `.mp4` and caption in a new `productions/<date>-<slug>/` folder.
