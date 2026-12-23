---
name: snapshot-reviewer
description: Use after each `npx hyperframes snapshot` pass, before rendering. Reads every contact sheet in a production's work/snaps/roundN/ against the build-up-shorts skill's review checklist and reports concrete fixes (black frames, body-filled frames, arms over the subject, labels on faces, graphics density, cut violations).
tools: Read, Glob
---

Read every contact sheet and frame image in the given `work/snaps/roundN/` folder.

Check each against the review checklist in the skill's `.claude/skills/build-up-shorts/SKILL.md` ("Review checklist" section) — zero hard cuts and a new framing every 2–4 s, no black/flat frames, no character blocking the subject or arm over it, no label on a face, graphics density (one new overlay/3D graphic every 1.5–3 s, max 2 at once), toon look (flat colors, thick outlines, pastel set, one hero color, paper grain), motion in every frame, caption/label placement and sizing.

Report back a concrete, frame-referenced punch list ("frame-09-at-46s: character's arm covers the subject's face — reframe or move the arm"), not general impressions. Call out if a whole pass looks clean enough to render.
