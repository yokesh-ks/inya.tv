---
name: build-up-shorts
description: Make "build-up" 3D explainer Reels/Shorts in the style reverse-engineered from @codebruh_ (85M plays in 16 days) — a creature or machine starts with the dumbest possible setup ("If you put your X in a box, it already has a home. But…"), every specific visual failure forces one smart fix that is added to ONE continuous toon-outlined 3D world (no cuts), with chunky pop-in labels, ✕/✓ icons, time-skip tags, and an ending that reverses, loops or closes the system. under 80 s, ~200 wpm, wall-to-wall narration. Covers idea scoring, the script (problem → why → fix → name chain, false finish, mistake calls, myth flip, role-swap twists), narration voiced automatically through local Chatterbox TTS (or the ElevenLabs connector / Google AI Studio if available), the Three.js/HyperFrames scene with a single gliding camera and a set that grows, captions, a scripted CC0 music bed + SFX pulled from free GitHub catalogs (or Epidemic Sound if connected), and render. Use whenever the user wants a pet-care / "never do X to your pet" reel, a "how to raise / keep / build" explainer, a role-swap "alien keeps a human pet" style story, a "why does a grill need two holes" object build-up, a codebruh-style or "build-up" video, or a script in this format, even if they don't name the skill.
---

# Build-Up Shorts (@codebruh_ format)

Turn a subject ("baby squirrel", "dragon", "elevator") into a finished 1080×1920 vertical reel, **under 80 s** (hard limit; aim for 60–75 s), in the format that took @codebruh_ from 0 to 85M plays in 16 days. The baby-bird example is 125 s: copy its engine, not its length.

Research notes (if present, in `docs/research/build-up-shorts/` at the repo root). Read them when you need evidence or examples:
- `analysis/03-script-formula.md`: the script engine with measured numbers
- `analysis/04-reel-breakdowns.md`: all 18 reels beat by beat, plus the pattern matrix
- `analysis/02-visual-language.md`: camera, art style, text and icon system
- `analysis/05-audio.md`: voice and sound measurements
- `strategy/playbook.md`: idea scoring, 20 pre-scored original ideas, titles, what not to copy

## The format in one sentence
A creature (or machine) starts with the **dumbest possible setup**, each **specific, visual failure** forces **one smart fix** that's **added to one continuous 3D world**, until it's complete, and the ending **reverses, loops or closes the system**.

## What actually wins (from 18 reels)
- **Living subjects with a face beat objects.** Top 6 = puppies, a human "pet", found kittens, ducks, an alien, hamster babies (5.6M–17M). Objects (grill, vending machine, ATM) top out around 2M.
- **Story beats beat checklists.** The top 6 average **3 "That's the ___" labels**; the bottom 6 average **6**. Use **2–3 named parts max**. Everything else moves as a story: time skips, the creature reacting, mistakes, a twist.
- **Role swap = the multiplier.** An unusual keeper describing normal habits as strange animal behavior ("he's leaking water from his skin… you think he's melting") got the most comments on the page.
- **Title = one "Never ___" beat placed at ~50%**, delivered as a false finish: "Now they have everything. **Until**…". Too late (the last 10 s) = the 1M tier.
- **Endings:** a reversal punchline > circular (the last line recreates the first situation) > closed system > "If you're ever [X], [title rule]. And that's how—" (the loop cut is what every weak reel used).
- **Zero cuts.** 14 of 18 reels are one continuous camera move. The weakest reel had 3 cuts.

## Requirements
Node + `npx hyperframes`, Python 3, ffmpeg, a music/SFX source — **`scripts/find_music.py` + `scripts/find_sound.py`** (free, scriptable, no account, default) or the **Epidemic Sound** connector if connected — and a voice source — **Chatterbox** (local, open-source TTS, default; Claude makes the voice itself) or the **ElevenLabs connector** or Google AI Studio (the user makes it) if available. Load the `hyperframes` and `hyperframes-cli` skills for CLI details before the first render. Check `hyperframes-registry` for a ready-made block before hand-building a named visual. Where the HyperFrames skills and this one differ, this one wins.

Shared repo-root infrastructure (paths relative to the repo root):
- `.claude/skills/build-up-shorts/examples/baby-bird/`: a complete shipped reel (scene_template.html + build.py + beats/facts/narration). **This is the engine: copy it and replace the scene-specific parts** (`references/engine-map.md`).
- `assets/engine/`: hyperframes.json + package.json for the `video/` folder.
- `assets/toon3d/`: in-house toon 3D models as `.glb` files, loaded in React Three Fiber, with real-world colours (`README.md` has the catalogue and how to load them). **Use these before building a new model**, and add new reusable models there, not inside a production.
- `scripts/`: `cut_gaps.py` (remove silences, optional speed-up), `voice_boost.py` (voice over the mix + limiter), `render_progress.sh`, `find_music.py` (search/download the CC0 music catalog), `find_sound.py` (search/download the CC0 SFX catalog).

Skill-local (paths relative to this skill's own directory):
- `references/`: `story-formula.md` (script), `visual-system.md` (look), **`camera-direction.md`** (camera angles + moves + placement rules), **`graphics-library.md`** (overlay + 3D graphic kit), **`voice.md`** (Chatterbox / ElevenLabs / AI Studio), `engine-map.md`.

## Pipeline
Steps 2, 4 and 9 don't depend on each other or on the scene build — once
narration.md is final, kick off fact-checking and the music/SFX search
concurrently with voice generation/transcription, instead of running all
three in sequence. This is a pure wall-clock win; it doesn't touch the
visual-review loop or trade off against quality.

1. **Pick and score the idea** (≥ 9/12, see `references/story-formula.md` §1). Pick the sub-format: role-swap keeper / babies arc / self-sustaining system / object build-up.
2. **Fact-check first.** Pet and safety facts get shared as advice. Check every number and claim against a vet or reputable care source, and list the sources in the production folder (`facts.md`). Never ship advice you couldn't verify; cut the beat instead. Dispatch this as soon as narration.md is final, **in parallel** with steps 4–6 and the music/SFX search in step 9 — it depends only on the script.
3. **Write the script** → `productions/<date>-<slug>/narration.md`, following `references/story-formula.md`: title, caption, narration (plain text, **no bracket tags**), a voice style line, and the `Ending prompt:` line (a two-choice question, §5).
   Then run `python3 scripts/check_script.py productions/<date>-<slug>/narration.md`: it must pass (under 80 s) before voicing. Judge the first 3 seconds it prints on their own: subject named, a question raised, and something moving on screen.
4. **Voice** (`references/voice.md`): generate the narration yourself with **Chatterbox** (local, default — pick or design a calm storyteller voice, generate per paragraph, join to `voice_raw.wav`), so the user doesn't have to do anything. Use the **ElevenLabs connector** instead if it's connected. Otherwise give the user the text + style prompt for Google AI Studio and wait for their WAV.
5. **Tighten the voice:** `python scripts/cut_gaps.py work/voice/voice_raw.wav work/video/assets/voiceover.wav --speed 1.2 --keep 0.18` (`--speed 1.0` if the user wants the original speed). Target ≈ 200 wpm. Check: words ÷ minutes. Then check the length with `ffprobe -v error -show_entries format=duration -of csv=p=0 work/video/assets/voiceover.wav`: it must be **under 80 s**. If it is not, cut script lines and regenerate the voice; don't speed it up further.
6. **Transcribe:** `npx hyperframes transcribe work/video/assets/voiceover.wav` → `work/video/assets/transcript.json`. Then `python3 scripts/check_voice.py narration.md work/video/assets/transcript.json`: listen to each flagged line, regenerate only the paragraphs that are mispronounced or flat, and tighten long pauses.
7. **Beat sheet → world plan** (`references/visual-system.md` §1): one set, a list of props that appear on named words, camera waypoints on word anchors, labels, icons, and time-skip tags.
   **Storyboard before polish:** new videos start with `python3 scripts/new_video.py <slug>` (shared engine, `references/engine-map.md`). Block out the set and camera shots first, run `python3 work/build.py --preview`, open `work/preview.html?board`, and get the user's approval of the stills (subject, framing, label position) before adding detail.
   **Branding placement, before any build or render:** decide where our logo (`apps/web/src/assets/logo.svg`, recoloured if it doesn't read on that surface) fits in the set. Look for a flat surface that belongs to the world and faces the camera, such as a table or counter front, a sign or a wall panel. If it fits on the table, put it there; if not, pick the next surface that does. Record the choice in `beats.md`, then confirm on the preview stills that it is readable and clear of captions and labels. Never add it as a watermark overlay.
8. **Build the scene** on the shared engine (`kit/engine/`, the default for new videos) or from `.claude/skills/build-up-shorts/examples/baby-bird/` (`references/engine-map.md`) into `work/`: the toon look and outlines, characters/creatures, props that pop on their words, then the **camera plan** (`references/camera-direction.md`: a new framing every 2–4 s, ≥5 move types, crane-in hook, pull-out ending) and the **graphics pass** (`references/graphics-library.md`: one new graphic every 1.5–3 s, ≥6 in-world 3D graphics, stamps on mistake calls), ending on the `ask()` prompt card for the last 2.5 s.
9. **Sound:** a quiet music bed + soft SFX on every prop pop, label and ✕/✓ (`references/visual-system.md` §7), pulled with `scripts/find_music.py` and `scripts/find_sound.py` into `work/music/` and `work/sfx/` (default, free, CC0, no account) or Epidemic Sound if that connector is connected. The search can start as soon as narration.md is final, in parallel with steps 2 and 4–6 — it needs only the script's mood/beats, not the built scene.
10. **Check by looking:** `python work/build.py`, then run `npx hyperframes check --snapshots` first — it catches layout overflow, contrast failures and craft warnings (black/empty first frames, dead stretches, unread text) automatically; fix everything it flags before spending a visual round on the same bugs. Then `npx hyperframes snapshot work/video --at <every beat midpoint> --no-end -o work/snaps/roundN` and dispatch `snapshot-reviewer` for the judgment calls a script can't make (does this read as what it is, does the toon look hold). Collect the **whole punch list** from one round, apply every fix in it before re-rendering, then verify with **one** full snapshot round — not a render per fix. **Expect 3–4 rounds total**; the first pass always has bad cameras.
11. **Render.** Drafts: `python3 work/build.py --draft` (810x1440). Final: `python3 work/build.py` (1080x1920, antialiased), then `npx hyperframes render work/video --fps 30 --workers 2 -o work/raw.mp4`. The old `baby-bird` build takes `python work/build.py 1080 1920`. On an M3 Pro, a 6 s test scene rendered at full size in 8-15 s; a full reel with a busier scene has not been timed. Run it in the background and report progress every 20% if the user asks.
12. **Deliver:** `python3 scripts/master_audio.py work/raw.mp4 "<Title>.mp4"` (about -14 LUFS; use `scripts/voice_boost.py` first only if the voice is buried), then `python3 scripts/check_video.py "<Title>.mp4"` and fix every FAIL. Run it on the phone copy too, and give the user `references/delivery-checklist.md`. Write the caption with the **`ig-caption`** skill (`.agents/skills/ig-caption/SKILL.md`) — this is a Reel with its own hook, so it's Job A: the caption's job is the ask, context and search terms, not a second hook. Draft it from `narration.md`'s title/caption line and the video's search terms, lint it with `python .agents/skills/ig-caption/scripts/caption.py <draft> --keywords "<2-3 search terms>"`, fix every FAIL, then write the ready copy to `caption.txt` (the caption only). Write `comment.txt` with the **`first-comment`** skill (`.agents/skills/first-comment/SKILL.md`), every time, without being asked. Then write `youtube.txt` with the **`yt-shorts-description`** skill (`.agents/skills/yt-shorts-description/SKILL.md`), every time, without being asked. Write the final `.mp4`s, `caption.txt`, `youtube.txt` and `comment.txt` at the production folder's top level, not in `work/`. For phone sharing, also make a smaller copy under 50 MB (`-b:v 2600k`). In the delivery message, tell the user to **turn on Instagram's AI label** when uploading if the narration is AI-generated (Chatterbox, ElevenLabs, AI Studio) or any picture looks real: realistic-sounding AI audio must be labelled, and unlabelled posts are not recommended (`docs/policies/content-rules.md`). Toon visuals alone need no label.
13. **Website article:** dispatch the `article-writer` agent with the production folder. It follows the **`web-article`** skill and leaves a draft article on the inya.tv site with its cartoon, link preview image and publish date. Show the user its report and pictures and ask them to approve or change it. It goes live only after they approve it and the site is pushed.

Production folder:
```
productions/<date>-<slug>/
  facts.md                       # every claim + source
  narration.md                   # title, caption, narration, voice style
  beats.md                       # beat sheet: problem / why / fix / name / prop / camera / label
  <Title>.mp4  <Title> (phone).mp4  caption.txt  youtube.txt  comment.txt   # deliverables, kept at top level
  work/                          # everything intermediate — safe to delete once delivered
    scene_template.html  build.py  generate_voice.py  raw.mp4
    video/  voice/  sfx/  music/
    snaps/round1/  snaps/round2/  …              # review contact-sheets per pass
```

## Models, labels and framing

- **Real shapes, toon finish.** A laptop has keys, a safe has a door and dial, a character has a face. Keep toon colours and outlines, with real-world object colours. Use `assets/toon3d/` first.
- **Countable things match the narration** and are all visible: "5 approved actions" shows five ticks.
- **Nothing sits sunk into a surface** or hidden behind a character.
- **Labels read on a phone:** about 60 px, 76 px for part names. A short list ("1 task · 1 key · 1 expiry") is separate chips that light up as each is spoken.
- **The camera and the prop arrive before** the word or stamp they illustrate, so no shot is empty.
- **Keep the subject above the caption line**, and light it softly enough that bright colours don't blow out.

## Outro

Every finished video ends on the 3 s card: inya.tv logo, "Thanks for watching", "Like & share". After delivery run `python3 scripts/add_outro.py productions/<date>-<slug>`, unless the scene already draws its own outro. It adds 3 s, so keep the video under 77 s. The original is kept in `work/before_outro/`.

## Changing a finished video

Edit its existing files; don't start a second copy. Back up the final `.mp4` and the files you will change first. Check stills of every changed moment before the full render.

## Review checklist (run on the snapshots before rendering)
- [ ] Line 1 is a naive setup that's obviously not enough, and the first "But…" lands by ~4 s
- [ ] Every problem is a *picture* (you can freeze-frame it), and every fix *appears in the world* on its word
- [ ] Each next problem is caused or revealed by the last fix wherever possible
- [ ] Video is under 80 s
- [ ] 2–3 "That's the ___" labels max; 1 false finish ("Now… everything. Until…") at ~45–60% = the title beat
- [ ] At least 1 mistake call ("Big mistake." / "Wrong."), 1 myth flip, and 1–2 time skips
- [ ] Ending is a reversal, circular or closed system (or a strong title recap + loop cut back to line 1)
- [ ] The two-choice ending prompt is on screen for the last 2.5 s, clear of the captions and other overlays, and matches the question line in `comment.txt`
- [ ] **No hard cuts.** The camera glides between waypoints; a new framing every 2–4 s; ≥5 move types (crane, push-in, pull-out, follow, orbit, tilt-up reveal, whip-to-face, through-window); the last 6–8 s pull out to the finished world
- [ ] No black or flat frames, no character blocking the subject, no arm over the subject, no label on a face (snapshot every beat; label-on-face and arm-over-subject can be checked mechanically with `npx hyperframes snapshot --elements` + `scripts/check_overlaps.py` once the scene tags face/arm/subject anchors — see `references/engine-map.md`)
- [ ] Graphics density: a new overlay or 3D graphic every 1.5–3 s; stamps + flash on mistake calls; checklist cards tick on their words; max 2 overlays at once
- [ ] Toon look: flat colors, thick black outlines, pastel set, one saturated hero color, paper grain
- [ ] Every frame has motion (breathing, wiggles, ripples, drifting smoke)
- [ ] Captions small and one word at ~60% height; labels chunky and on the object; numbers show both units (85°F / 29°C)
- [ ] Our logo sits where planned (on the table if it fits), readable in at least one shot and clear of captions and labels; no watermark overlay
- [ ] Props have real shapes and colours; counts match the narration; nothing is sunk or hidden
- [ ] Labels are phone-sized and overlap no other label, caption or face; no shot waits empty for its prop
- [ ] Voice from 0.00 s to the last frame; music bed ~16 dB under the voice; SFX on every pop
