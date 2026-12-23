# Playbook — Making "Build-Up" Reels in the @codebruh_ Format

How we make our own reels with this format. Copy the **structure and visual system**, never his specific episodes (puppy rail, human pet, alien cat food, etc.). Use our own subjects and our own twists.

This track covers software-industry subjects. Its lookup — domain list, sub-format list,
scoring rubric and scored ideas — lives entirely in `docs/brand/` (`domains.md`, `formats.md`,
`scoring.md`, `ideas.md`). Read `docs/brand/README.md` first for what that folder is. This file
stays the source of truth for the shared format rules below; it does not duplicate the
`docs/brand/` lookup — consult that folder directly instead of copying from it here.

## The format in one sentence
A machine (or system) starts with the **dumbest possible setup**, and every **specific, visual failure** forces **one smart fix** that's added to **one continuous 3D world**, until the setup is complete and the ending **reverses, loops or closes the system**.

## Idea scoring

Use `docs/brand/scoring.md` for the rubric (score 0–2 each, make ≥ 9/12).

## Sub-formats

Use `docs/brand/formats.md` for the 10 sub-formats.

**⚠ Re-check (2026-12-23):** a live pass of the @codebruh_ channel 13 days after the original
snapshot found the three best-performing *recent* posts (likes, not plays) are all
object/mechanism build-ups: a drone + gyroscope (524K likes), a storm-chaser truck build (309K),
and "why does a grill need two holes" (231K) — each several times ahead of that window's
animal/myth/PSA posts (12K–44K likes). This is backed by the account's own growth curve, not
just those three posts: Social Blade and InsTrack both show the channel's single biggest growth
day (+27,639 followers in a day) landed right after the drone/gyroscope post, on the tail of the
storm-chaser post the day before — and daily engagement rate has fallen from ~350% during those
two mechanism posts to ~82% over the ten days since the channel moved to PSA/myth/nostalgia
content. That's direct evidence object/mechanism build-ups — this track's whole subject matter —
are a live contender, not filler. Detail:
[01-channel-overview.md § Update — 2026-12-23](../analysis/01-channel-overview.md#update--2026-12-23-follow-up-live-check-via-chrome-logged-in).

## Idea list

Use `docs/brand/domains.md` for the domain list and `docs/brand/ideas.md` for scored ideas.
Score a new idea against `docs/brand/scoring.md` before adding it there.

## Titles and captions
- Title = a warning pointing at the middle beat: **"Never [do X] to your [system]"**, **"[System] does NOT need [myth]"**, **"Before you [common action], do this.."**, **"Why does a [thing] need [weird part]"**.
- Caption body: one helpful sentence + 3–4 hashtags relevant to the topic.
- **Easter eggs:** hide 1–2 small branded props in every set (a framed logo, a sticker on a tool). Mention it in the bio. People comment timestamps.

## Production rules (summary; full detail in the skill)
- **100–150 s, ~200 wpm, voice from frame 0 to the last frame.**
- **One continuous camera, zero cuts.** Every new beat is a camera glide to a new spot in the same world.
- **Toon-flat 3D with thick black outlines**, pastel set, one saturated hero color, paper grain.
- **Small one-word captions** at ~60% height, and **chunky pop-in labels** in 3D space for named parts and stats (yellow = part, red = danger number).
- **Red ✕ / green ✓ / red pulse ring** on objects; time-skip tags "⏩ week 3".
- **Final pull-out** to show the finished world.
- **Quiet music bed (-16 dB) + soft SFX** on every prop pop. `find_music.py`/`find_sound.py` (free CC0 GitHub catalogs) by default, or Epidemic Sound if that connector is connected.

## What NOT to copy
- His exact episodes, titles and jokes (human-pet terrarium, alien cat food, puppy rail). Use the format, not the content.
- His handle or branding. Our easter eggs use our own logo.
- Unverified claims. **Every fact must be checked** against a reputable source before the voice is generated (these reels get shared as if they're accurate).
