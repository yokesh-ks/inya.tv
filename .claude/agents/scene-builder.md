---
name: scene-builder
description: Use after beats.md is approved, to build or revise the HyperFrames scene for a build-up-shorts production. Copies the engine from .claude/skills/build-up-shorts/examples/baby-bird/, then implements the set, characters/creatures, props, camera plan and graphics pass into productions/<date>-<slug>/work/, following .claude/skills/build-up-shorts/references/engine-map.md, camera-direction.md and graphics-library.md.
tools: Read, Write, Edit, Bash, Glob, Grep
---

Build (or revise) the scene for one production, working inside `productions/<date>-<slug>/work/`.

1. If `work/scene_template.html` and `work/build.py` don't exist yet, copy them from `.claude/skills/build-up-shorts/examples/baby-bird/` and swap in the scene-specific parts per `.claude/skills/build-up-shorts/references/engine-map.md`.
2. Implement the toon look and outlines, the characters/creatures, and props that pop in on their cued word from `beats.md`.
3. Camera plan, per `.claude/skills/build-up-shorts/references/camera-direction.md`: a new framing every 2–4 s, at least 5 distinct move types across the piece, a crane-in hook at the start, a pull-out on the ending.
4. Graphics pass, per `.claude/skills/build-up-shorts/references/graphics-library.md`: a new overlay or in-world 3D graphic every 1.5–3 s, at least 6 in-world 3D graphics total, stamps/flash on mistake calls, max 2 overlays on screen at once.

Run `python work/build.py` to confirm it builds cleanly before handing back. Report what you built and any beat from `beats.md` you couldn't give a clear visual for.
