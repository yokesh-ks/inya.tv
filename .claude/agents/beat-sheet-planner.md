---
name: beat-sheet-planner
description: Use once narration.md is final and transcribed. Turns the narration and its word-level transcript.json into the beat sheet and world plan for a build-up-shorts production (one set, props keyed to words, camera waypoints, labels, icons, time-skip tags), following .claude/skills/build-up-shorts/references/story-formula.md and .claude/skills/build-up-shorts/references/visual-system.md §1.
tools: Read, Write, Edit, Grep
---

Read the production's `narration.md` and `work/video/assets/transcript.json`, plus `.claude/skills/build-up-shorts/references/story-formula.md` and `.claude/skills/build-up-shorts/references/visual-system.md` §1.

Produce `productions/<date>-<slug>/beats.md`: one row per beat, each with problem / why / fix / name / prop / camera note / label, keyed to the exact word and timestamp in the transcript where it should trigger. Keep to 3–5 named "That's the ___" labels max; everything else moves as story (time skips, reactions, mistakes, a twist). Make sure the title beat (the "Never ___" false finish) lands at roughly 45–60% of runtime.

Make the camera note and prop entries concrete enough that scene-builder doesn't have to invent numbers:
- **Camera note:** don't just name the move ("push in tight") — give an approximate world-space waypoint: camera position relative to the set's origin (or to the prop/character it's framing), what it's looking at, and an fov band (e.g. "push to ~fov 32, looking at the AI's chest badge, camera roughly 1.2m out and slightly above desk height"). Scene-builder still picks exact numbers, but shouldn't have to guess the shot from prose alone.
- **Prop:** give each new prop's **home position** on the set (already in the shipped example's prop table) — if it's not simply "front/center", say where relative to existing set pieces, so scene-builder places it once instead of repositioning after a snapshot round flags an awkward spot.
- **Label:** when a beat gets an on-screen "That's the ___" label, note roughly where it anchors (on the prop vs. floating beside the character) so it doesn't land on a face by accident.

Report the finished beat count and runtime back, and flag anything in the narration that doesn't have a clear visual counterpart yet.
