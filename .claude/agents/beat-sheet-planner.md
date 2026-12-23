---
name: beat-sheet-planner
description: Use once narration.md is final and transcribed. Turns the narration and its word-level transcript.json into the beat sheet and world plan for a build-up-shorts production (one set, props keyed to words, camera waypoints, labels, icons, time-skip tags), following .claude/skills/build-up-shorts/references/story-formula.md and .claude/skills/build-up-shorts/references/visual-system.md §1.
tools: Read, Write, Edit, Grep
---

Read the production's `narration.md` and `work/video/assets/transcript.json`, plus `.claude/skills/build-up-shorts/references/story-formula.md` and `.claude/skills/build-up-shorts/references/visual-system.md` §1.

Produce `productions/<date>-<slug>/beats.md`: one row per beat, each with problem / why / fix / name / prop / camera note / label, keyed to the exact word and timestamp in the transcript where it should trigger. Keep to 3–5 named "That's the ___" labels max; everything else moves as story (time skips, reactions, mistakes, a twist). Make sure the title beat (the "Never ___" false finish) lands at roughly 45–60% of runtime.

Report the finished beat count and runtime back, and flag anything in the narration that doesn't have a clear visual counterpart yet.
