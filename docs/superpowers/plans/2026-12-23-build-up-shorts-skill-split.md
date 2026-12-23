# Build-Up Shorts Skill Split Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the `stackup-shorts` repo into a multi-skill inya.tv project by extracting the shorts pipeline into a real, lazily-loaded Claude Code skill (`.claude/skills/build-up-shorts/`), renaming its "stackup" identity to "build-up" everywhere it appears, and leaving root-level `scripts/`, `research/`, `assets/`, `.claude/agents/` as shared infrastructure future skills (e.g. an image generator) can reuse.

**Architecture:** Today's root `AGENTS.md` (always-loaded via `CLAUDE.md`'s `@AGENTS.md`) IS the full pipeline doc. It moves, near-verbatim, to `.claude/skills/build-up-shorts/SKILL.md` with its `name`/title renamed. Its `references/` folder moves with it (skill-specific, not shared). Root `AGENTS.md` shrinks to a short, always-loaded project overview. Nothing that is genuinely shared (`scripts/`, `research/`, `assets/`, `.claude/agents/`) moves or is renamed — only prose mentions of "stackup" inside the four subagent files are updated.

**Tech Stack:** Markdown files only; no code changes (confirmed no `.py`/`.sh` file contains the string "stackup").

**Spec:** Design agreed in conversation (no separate spec file) — see this plan's Global Constraints for the exact decisions made.

## Global Constraints

- No existing folder is renamed. `references/` keeps its name; it only changes parent directory (root → `.claude/skills/build-up-shorts/`).
- `scripts/`, `research/`, `assets/`, `productions/`, `.claude/agents/` stay at the repo root, unmoved — shared across all current and future skills.
- All shell/pipeline commands in the skill continue to be written as if run with cwd = repo root (e.g. `scripts/cut_gaps.py`, `python work/build.py`) — do not prefix them with `../../../`.
- Every "stackup-shorts" / "Stackup Shorts" / "Stackup" string in the repo becomes "build-up-shorts" / "Build-Up Shorts" / "Build-Up" respectively.
- `CLAUDE.md`'s `@AGENTS.md` import is left untouched — it still resolves, just to a shorter file.

## Review Focus

- A stray `references/` path left root-relative somewhere (in the four agent files, the two chatterbox scripts, or README) would silently 404 once the folder moves — every mention must be checked, not just the ones already known.
- `snapshot-reviewer.md` points at "the skill's `AGENTS.md`" for the review checklist; that checklist is moving into `SKILL.md` — missing this one breaks that subagent's only instruction source.
- The Skill tool only lists a skill when its frontmatter is well-formed (`name`/`description` keys, closing `---`); a slip while copying `AGENTS.md`'s frontmatter into `SKILL.md` would make `build-up-shorts` invisible to the Skill tool even though the file exists.
- Root `AGENTS.md`'s shrink must not drop the `@AGENTS.md` import chain (`CLAUDE.md` still imports `AGENTS.md` by that exact filename) or leave root `AGENTS.md` without frontmatter-free, file-still-valid Markdown.
- A leftover "stackup" string anywhere (file content, not just the 4 files already found by grep) would contradict the rename; the final task greps the whole repo, not just the files touched by earlier tasks.

---

### Task 1: Create the `build-up-shorts` skill file

**Files:**
- Create: `.claude/skills/build-up-shorts/SKILL.md`

**Interfaces:**
- Produces: the skill's frontmatter `name: build-up-shorts` and its `description:` (copied verbatim from current `AGENTS.md` line 3 — already describes the "build-up" format correctly, no change needed there), which the Skill tool uses to list and trigger this skill. Later tasks (4, 6, 7) point at this file's path.

- [ ] **Step 1: Copy current `AGENTS.md` (all 78 lines) to `.claude/skills/build-up-shorts/SKILL.md`**

- [ ] **Step 2: Edit the new file's frontmatter line `name: stackup-shorts` → `name: build-up-shorts`**

- [ ] **Step 3: Edit the new file's heading `# Stackup Shorts (@codebruh_ format)` → `# Build-Up Shorts (@codebruh_ format)`**

- [ ] **Step 4: Verify no other "stackup"/"Stackup" string remains in the new file**

Run: `grep -in stackup .claude/skills/build-up-shorts/SKILL.md`
Expected: no output (confirms line 2 and line 6 — now renamed — were the only two occurrences, matching the earlier repo-wide grep)

- [ ] **Step 5: Commit**

```bash
git add .claude/skills/build-up-shorts/SKILL.md
git commit -m "add build-up-shorts as a real Claude Code skill"
```

---

### Task 2: Move `references/` into the skill

**Files:**
- Move: `references/story-formula.md`, `references/visual-system.md`, `references/camera-direction.md`, `references/graphics-library.md`, `references/voice.md`, `references/engine-map.md` → same filenames under `.claude/skills/build-up-shorts/references/`
- Remove: root `references/` directory (once empty)

**Interfaces:**
- Produces: `.claude/skills/build-up-shorts/references/*.md`, which Task 1's `SKILL.md` already points to by the relative path `references/<file>.md` (correct once both live under the same skill directory — no edits needed in `SKILL.md` for this).

- [ ] **Step 1: Move the six files**

```bash
mkdir -p .claude/skills/build-up-shorts/references
git mv references/story-formula.md references/visual-system.md references/camera-direction.md references/graphics-library.md references/voice.md references/engine-map.md .claude/skills/build-up-shorts/references/
```

- [ ] **Step 2: Verify the move and that root `references/` is gone**

Run: `ls .claude/skills/build-up-shorts/references/ && test -d references/ && echo STILL-THERE || echo GONE`
Expected: lists the 6 files, then `GONE`

- [ ] **Step 3: Commit**

```bash
git add -A -- references .claude/skills/build-up-shorts/references
git commit -m "move references/ into the build-up-shorts skill"
```

---

### Task 3: Point the four subagents at the new skill name and paths

**Files:**
- Modify: `.claude/agents/beat-sheet-planner.md`
- Modify: `.claude/agents/fact-checker.md`
- Modify: `.claude/agents/scene-builder.md`
- Modify: `.claude/agents/snapshot-reviewer.md`

**Interfaces:**
- Consumes: `.claude/skills/build-up-shorts/references/*.md` (Task 2) and `.claude/skills/build-up-shorts/SKILL.md` (Task 1) as the new paths these files must point to.

- [ ] **Step 1: In `beat-sheet-planner.md`, replace "a stackup-shorts production" with "a build-up-shorts production", and replace both `references/story-formula.md` / `references/visual-system.md` mentions (description + body) and the phrase "from the skill root" with `.claude/skills/build-up-shorts/references/story-formula.md` / `.../visual-system.md`, dropping "from the skill root" (no longer accurate)**

- [ ] **Step 2: In `fact-checker.md`, replace "a stackup-shorts narration.md" with "a build-up-shorts narration.md"**

- [ ] **Step 3: In `scene-builder.md`, replace "a stackup-shorts production" with "a build-up-shorts production", and replace the three `references/engine-map.md`, `references/camera-direction.md`, `references/graphics-library.md` mentions with their `.claude/skills/build-up-shorts/references/...` paths**

- [ ] **Step 4: In `snapshot-reviewer.md`, replace "the skill's `AGENTS.md`" with "the skill's `.claude/skills/build-up-shorts/SKILL.md`"**

- [ ] **Step 5: Verify**

Run: `grep -in stackup .claude/agents/*.md; grep -n '^references/\| references/' .claude/agents/*.md`
Expected: first grep has no output; second grep's only matches are inside already-qualified `.claude/skills/build-up-shorts/references/...` paths (no bare `references/...` left)

- [ ] **Step 6: Commit**

```bash
git add .claude/agents/beat-sheet-planner.md .claude/agents/fact-checker.md .claude/agents/scene-builder.md .claude/agents/snapshot-reviewer.md
git commit -m "point subagents at build-up-shorts skill name and paths"
```

---

### Task 4: Update the chatterbox script comments

**Files:**
- Modify: `scripts/setup_chatterbox.sh`
- Modify: `scripts/test_chatterbox.sh`

- [ ] **Step 1: In `setup_chatterbox.sh` line 2, replace `references/voice.md` with `.claude/skills/build-up-shorts/references/voice.md`**

- [ ] **Step 2: In `test_chatterbox.sh` line 3, replace `references/voice.md` with `.claude/skills/build-up-shorts/references/voice.md`**

- [ ] **Step 3: Verify**

Run: `grep -n 'references/voice.md' scripts/setup_chatterbox.sh scripts/test_chatterbox.sh`
Expected: both lines now show the `.claude/skills/build-up-shorts/references/voice.md` path

- [ ] **Step 4: Commit**

```bash
git add scripts/setup_chatterbox.sh scripts/test_chatterbox.sh
git commit -m "point chatterbox scripts at the moved references/voice.md"
```

---

### Task 5: Shrink root `AGENTS.md` to an inya.tv project overview

**Files:**
- Modify: `AGENTS.md`

**Interfaces:**
- Produces: the always-loaded project overview `CLAUDE.md` pulls in via `@AGENTS.md`. Must name `.claude/skills/build-up-shorts/SKILL.md` (Task 1) and the shared root folders, so a reader lands on the right skill file.

- [ ] **Step 1: Replace the entire contents of `AGENTS.md` with:**

```markdown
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
- `research/` — reverse-engineering notes on source formats.
- `assets/` — shared fonts and example render engines.
- `productions/` — one folder per finished piece of content (not committed —
  see `.gitignore`).
- `.claude/agents/` — subagents any skill's pipeline can dispatch.
```

- [ ] **Step 2: Verify**

Run: `grep -in stackup AGENTS.md; head -1 AGENTS.md`
Expected: grep has no output; `head -1` prints `# inya.tv`

- [ ] **Step 3: Commit**

```bash
git add AGENTS.md
git commit -m "shrink root AGENTS.md to an inya.tv project overview"
```

---

### Task 6: Update `README.md`

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace the entire contents of `README.md` with:**

```markdown
# inya.tv

Social media content pipeline for inya.tv, built as a set of Claude Code
skills under `.claude/skills/`.

## Skills

- **build-up-shorts** — makes "build-up" 3D explainer Reels/Shorts in the
  style reverse-engineered from @codebruh_: a creature or machine starts
  with the dumbest possible setup, and each specific visual failure forces
  one smart fix, added to one continuous toon-outlined 3D world, until the
  ending reverses, loops or closes the system. Driven by
  [`.claude/skills/build-up-shorts/SKILL.md`](.claude/skills/build-up-shorts/SKILL.md),
  which runs the full pipeline: idea scoring, script, voiceover
  (Chatterbox/ElevenLabs/Google AI Studio), HyperFrames/Three.js scene
  build, camera and graphics passes, music/SFX, snapshot review, and
  render.
- More skills (e.g. an image generator) land here as they're built.

## Layout

- `.claude/skills/<name>/` — each skill: its `SKILL.md` and anything
  specific to it (`build-up-shorts` keeps its `references/` here:
  `story-formula.md`, `visual-system.md`, `camera-direction.md`,
  `graphics-library.md`, `voice.md`, `engine-map.md`).
- `.claude/agents/` — subagents shared across skills' pipelines
  (`beat-sheet-planner`, `fact-checker`, `scene-builder`,
  `snapshot-reviewer`).
- `scripts/`, `research/`, `assets/` — shared infrastructure any skill can
  use: scripts (`setup_chatterbox.sh`, `test_chatterbox.sh`,
  `cut_gaps.py`, `voice_boost.py`, `find_music.py`, `find_sound.py`,
  `render_progress.sh`), research notes, and shared assets (fonts, the
  shipped example engine in `assets/example-baby-bird/`,
  `assets/engine/`).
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
```

- [ ] **Step 2: Verify**

Run: `grep -in stackup README.md`
Expected: no output

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "update README for the multi-skill inya.tv layout"
```

---

### Task 7: Repo-wide verification sweep

**Files:** none (read-only verification task)

- [ ] **Step 1: Confirm no "stackup" string remains anywhere in tracked files**

Run: `git grep -in stackup -- . ':!.venv_chatterbox' ':!.pytest_cache'`
Expected: no output

- [ ] **Step 2: Confirm root `references/` is gone and the skill copy exists with all 6 files**

Run: `test -d references/ && echo FAIL || echo OK; ls .claude/skills/build-up-shorts/references/ | wc -l`
Expected: `OK`, then `6`

- [ ] **Step 3: Confirm `scripts/`, `research/`, `assets/`, `productions/`, `.claude/agents/` are untouched in location**

Run: `git status --short`
Expected: clean (everything from Tasks 1–6 already committed); no unexpected deletions/moves outside `references/` and the files edited above

- [ ] **Step 4: Confirm `CLAUDE.md`'s import still resolves**

Run: `test -f AGENTS.md && grep -c '@AGENTS.md' CLAUDE.md`
Expected: `AGENTS.md` exists; `CLAUDE.md` still contains exactly one `@AGENTS.md` reference

- [ ] **Step 5: Confirm the skill is well-formed for the Skill tool**

Run: `head -4 .claude/skills/build-up-shorts/SKILL.md`
Expected: `---`, `name: build-up-shorts`, a `description:` line, then eventually a closing `---` — valid frontmatter block
