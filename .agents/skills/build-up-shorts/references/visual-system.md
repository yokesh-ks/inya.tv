# Visual system (build-up reels)

How to get the @codebruh_ look. The working engine is `.claude/skills/build-up-shorts/examples/baby-bird/` (see `engine-map.md`); everything is a pure function of `t`. For camera work read `camera-direction.md`; for overlays and 3D graphics read `graphics-library.md`.

## Contents
1. Beat sheet → world plan
2. Toon look (materials, outlines, grain)
3. One continuous camera
4. The set that grows (props on words)
5. Text: captions, labels, stat badges
6. Icons and time skips
7. Sound
8. Pitfalls

## 1. Beat sheet → world plan (`beats.md`)
One row per beat: `anchor phrase | problem picture | fix prop(s) | label text + color | camera waypoint | icon | SFX`.
Then design **one set** that can hold every fix: a laundry room corner, a backyard with a deck, a pond cross-section, a terrarium. Lay it out so the camera can glide between beat spots in under ~1.5 s. All props exist from t = 0 but stay hidden (scale 0) until their word.

Make the camera waypoint and prop home position concrete, not just a move name —
a production that only wrote "push in tight on the badge" left scene-builder to
invent the actual position/target/fov on every beat, and redo it when a later
snapshot round found the framing wrong. Give each waypoint an approximate
position relative to the set's origin (or to the prop/character it frames), what
it looks at, and an fov band; give each new prop a home position relative to
existing set pieces, not just "pops in on its word".

## 2. Toon look
- **Materials:** replace `MeshStandardMaterial` with `MeshToonMaterial` and a 3-step gradient map (a tiny DataTexture: `[90, 170, 255]`, `NearestFilter`). Keep colors flat and pastel: walls `#cfe3ee` / `#f2d9c9`, floors `#e9e4d8` with speckles. Give each scene **one saturated hero color** (the creature, the keeper's outfit).
- **Lighting:** a HemisphereLight (intensity ~1.6) plus a soft DirectionalLight for the toon bands. Use few or no cast shadows; a dark ellipse "blob" under each character reads better. No ACES on toon: set `renderer.toneMapping = THREE.NoToneMapping`.
- **Outlines (the signature):** inverted hull in **screen space** (the `OLM` shader in the engine). It pushes the back-face hull along smoothed normals (`onorm` attribute, averaged per position so hard-edged boxes don't crack) by a fixed number of pixels in clip space, so every object gets the same 3 px line at any distance. Flag meshes with `userData.ol = true`; skip particles, decals, planes and glow.
- **Paper grain:** a full-screen HTML overlay `div` with a tiled noise PNG/canvas at `opacity:.10`, `mix-blend-mode:multiply`, plus small random dots on floor textures (`ctex`).
- **Characters:** the `human()` builder with **low-detail faces** (dot eyes, simple brows), one bold outfit color. Animals are rounder and more expressive than humans: blinking, ear and tail wiggles, breathing scale (`1 + 0.02*sin(t*3)`).
- **Cross-section mode** for anything with an inside (pond, burrow, machine, egg): cut the ground with a box clipped by `material.clippingPlanes`, and paint the cut face with soil layers, stones and roots.

## 3. One continuous camera (no cuts)
- `WAYPOINTS = [(anchorTime, pos[x,y,z], target[x,y,z], fov), …]`, one per beat, built in `build.py` from word anchors (`at("phrase") - 0.3`).
- Camera(t): find the surrounding waypoints and ease with `smoothstep` over a **0.8–1.4 s glide**, then **hold with a slow drift** (0.5–1% dolly per second plus a tiny orbit) until the next beat. Never jump: every move is interpolated.
- Shot grammar:
  - **home angle**: a high 3/4 dollhouse view, 35–50° down, showing the floor and two walls;
  - **push in** on each problem (fov 30–35 or a closer pos);
  - **pull back** after each fix so the new prop sits in context;
  - **final 6–8 s**: a long pull-out / crane-up that reveals the finished world (and the twist, if any).
- Time skip: hold the camera and change the light (day ↔ night via the hemisphere color plus the window emissive) under a "⏩ week 3" tag.

## 4. The set that grows
- Each fix prop pops in on its word: scale `0 → 1.08 → 1` with a back-out ease over 0.35 s, or slides up from below the floor / drops in from above for big parts (walls, rails, panels).
- Wrong moves appear, get a red ✕, then shrink away (0.3 s) before the right fix appears with a green ✓.
- Persistent: once added, a prop stays for the rest of the reel. The last frame should show everything.

## 5. Text
- **Captions:** one word (two max) at a time, **white, ~44 px rounded bold sans (Poppins/Nunito ExtraBold), 3 px dark outline**, centered at 58–62% of the height. Change it in `build.py` to group = 1–2 words instead of 4.
- **Labels** (named parts): chunky rounded font (Fredoka/Baloo, 64–80 px), colored fill + 5 px dark stroke + slight drop shadow, **projected onto the object's 3D position** each frame (`vector.project(camera)`). They pop on the "That's the ___" word, live ~2.5 s, then fade. Yellow/orange = part, red = danger, green/blue = neutral facts.
- **Stat badges:** a big number + small unit line under it, both units ("85°F / 29°C", "3 ft / 90 cm"). Red when bad, green when good. Optional mini-UI: a progress bar ("3–12 weeks"), a calendar card, a checklist with ticks, a rounded picture-in-picture inset for a close-up (scale reading, x-ray).

## 6. Icons and time skips
- Red ✕ and green ✓ drawn as thick rounded strokes, placed on the object (projected), popping with a 0.25 s overshoot.
- **Pulsing red ring** under or around the danger spot (two expanding circles, 0.8 s loop) while the narrator describes it.
- "?" / "!" bubbles over heads; wavy stink lines, sweat drops, ripple circles; a yellow ⚠ triangle for incoming predators.
- Time-skip tag: "⏩ day 10" top-left in a white pill with dark text, sliding in for ~1.5 s.
- Branding: plan where our own logo fits before building (SKILL.md step 7). Put it on the table if it fits there, otherwise on another flat surface in the world that faces the camera. Small extra props with the logo are fine. Never a corner watermark.

## 7. Sound (free-sfx-library + music-files by default; Epidemic Sound if connected)
- **Source, default (free, scriptable, no account):**
  - **Music bed** — `python scripts/find_music.py search <folder/mood words> --max <seconds>` then `get <n> --out video/assets/` (`references/engine-map.md` has the full recipe). Pulls from [Arnav12S/music-files](https://github.com/Arnav12S/music-files) on GitHub: 657 tracks / ~45 hours, all CC0 1.0, Public Domain, or US Government work — no attribution legally required, but note the artist in `narration.md` anyway. Only 5 broad style folders (`01 Ambient & Downtempo`, `02 Chill House & Lounge`, `03 Solo Piano`, `04 Classical`, `05 Christmas`), no per-track mood tags — pick the closest folder + duration rather than an exact mood.
  - **SFX** — `python scripts/find_sound.py search <words> --max <seconds>` then `get <n> --out video/assets/`. Pulls from [Robj1925/free-sfx-library](https://github.com/Robj1925/free-sfx-library): 7,863 CC0/public-domain files, synthetic (no recordings), tagged by word/category.
  - Both scripts need no clone, no API key, no login: they cache a small catalog file and fetch only the tracks you pick, straight from raw GitHub. Verified working 2026-12-22.
  - If the Epidemic Sound connector is connected, use it instead for both (see `engine-map.md`) — better catalogue depth, but not required.
- **Rejected alternatives (checked 2026-12-22, don't retry without a reason):** Uppbeat and Pixabay Music have no API and no scriptable download path (Pixabay's site is bot-walled to `curl`; Uppbeat's API is unreleased and its free tier needs a sign-in + 3/month cap) — manual browser download only, keep as a last resort. The `pixabay-music-api` GitHub proxy works technically but ships one shared public API key that's already rate-limited by other users — don't depend on it.
- **Bed:** one soft, warm track (search "playful curious documentary", "light acoustic lo-fi", "whimsical pizzicato") at about **−16 dB under the voice**, constant, faded in over the first 0.2 s and out on the last frame.
- **SFX on every visual event:** a soft pop/bubble on each label and prop pop-in, a slide/whoosh on camera glides longer than 1 s (quiet), a dull thud or "error" blip on ✕, a soft ding on ✓, ticks for clocks and time skips, and creature foley (squeaks, chirps). Comedy beats (absurd reels only): boing, splat, cartoon slide-whistle.
- The voice runs from 0.00 s to the last frame. No music intro.

## 8. Pitfalls
- Outline hulls double the draw calls. Merge static set geometry before adding hulls, and turn off shadows to keep render time sane.
- Projected labels jitter if computed from a moving mesh's bounding box. Use a fixed anchor `Object3D` parented to the prop.
- MeshToonMaterial ignores roughness and metalness, so fake shine with a white decal shape instead.
- A 75 s reel at 30 fps is 2,250 frames. Render at 810×1440 internal (75%), no anti-aliasing, GPU auto, `--workers 2`.
