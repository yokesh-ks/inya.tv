# Engine map: reuse the baby-bird engine for any new reel

`.claude/skills/build-up-shorts/examples/baby-bird/` is a complete, shipped 125 s reel (toon Three.js world inside HyperFrames). Copy both files into a new production folder and replace only the scene-specific parts.

## build.py (Python)
| Section | Reuse? | What to change |
|---|---|---|
| transcript load + `FIX` ASR slips + `find()` / `at()` | reuse | the `FIX` dict |
| `P = dict(key="phrase", ...)` → `E` anchor times | **rewrite** | one key per beat word |
| captions (1–2 words, 62 px, y 1130) | reuse | nothing |
| `tr(name, start, dur, vol, ms, fin, fout, lane)` audio helper | reuse | |
| SFX timeline | **rewrite** | one SFX per visual event, keyed on `e["..."]` |
| template fill (`__END__`, `__DATA__`, `__AUDIO__`, `__RW__`, `__RH__`) | reuse | |
It prints `MISSING SFX: [...]`. Get those with `python scripts/find_sound.py search <words> --max <s>` → `get <n> --out video/assets/` (default) or Epidemic Sound if connected, before rendering (see `visual-system.md` §7).

## scene_template.html (JS module)
| Block | Reuse? | Notes |
|---|---|---|
| HyperFrames clock + `host.render(t)` + `buildReady` | reuse | everything is a pure function of `t` |
| Toon `M(color)` (MeshToonMaterial + 3-step gradient), NoToneMapping | reuse | |
| **Screen-space outline** `OLM` shader + `onorm()` smoothed normals + `addOutlines()` | reuse | 3 px at 810 wide; flag meshes with `userData.ol` |
| Builders: `mesh`, `box` (rounded `rbox`), `sph`, `limb`, `ctex`/`redraw`, `blob` shadows | reuse | |
| Lights + vertex-color sky dome + fog | reuse | sky tint drives the day/night flicker |
| Ground, sidewalk, street, instanced grass/flowers, bg trees, hills, clouds | reuse/adapt | outdoor sets |
| `human()` rig + `expr()` faces (smile, grin, o, scream, worry) + `walk()`/`idle()` | reuse | change the colors/outfit only |
| `bird()` rig + `bpose()` (hop, flap, gape, shiver, tail wag, head look) | reuse | a template for any small creature: change the parts |
| Cat (sit, tail swish, paw lick) | reuse/adapt | |
| PATH waypoints `[t, x, z, ry?, back?]` + smoothed facing + distance-based walk phase | reuse | rewrite the waypoints |
| Per-character pose windows (`bump(t,a,b)` blends) | **rewrite** | crouch / carry / reach / hold / phone |
| Props + their `update*()` timelines | **rewrite** | |
| Camera `KF` + recursive `camK` blend | reuse system, **rewrite keys** | read `camera-direction.md` |
| Overlay kit `O()`, `A()`, `FX()`, `lab/mx/mk/card/tag`, stamps, flash, grain, vignette | reuse | read `graphics-library.md` |
| `host.render` order: world → `updateMatrixWorld` → dependent objects → camera → render → overlays | reuse | children that read world positions must update after their parents |

## Optional: mechanical label/arm overlap markers
`scripts/check_overlaps.py` can flag "label on face" and "arm over subject" from
`npx hyperframes snapshot --elements elements.json` instead of by eye — but faces/arms
are inside the WebGL canvas, not separate DOM nodes, so `--elements` can't see them
until the scene also renders small overlay markers at those screen positions using
the existing `O()`/`A()` kit, labelled with the sentinel prefixes the script expects
(`⚓face:`, `⚓arm:`, `⚓subject:`), e.g. `O('<span class="hfregion">⚓face:bird</span>', t0, t1, A(() => birdHeadWorldPos))`.
Markers need real, non-zero-opacity pixels to be detected at all (`opacity: 0` is
invisible to `--elements`) — size them small (a few px) and color them to blend with
the set so they don't show up in the render. This is optional: skip it and rely on
the visual review alone if it's not worth the scene-specific wiring for a given reel.

## Shared prop kit (`kit/`)
Ready-made CC0 models from `assets/models/`, with toon materials and outlines. In `build.py`, replace a `__PROPS__` marker in the module script (after the three.js import) with `props.script([...names])`; see `kit/props.py`. Then:

```js
const prop = createProps({ gradientMap: GM, parent: scene });
const chair = await prop("chair_A", { x: .5, z: -.4, ry: Math.PI, height: .9 });
addOutlines(); // after every prop has loaded
```

The returned group's origin is the centre of the prop's base, so scale pop-ins grow from the floor; `userData.size` gives its size. Because loading is async, call `host.ready()` only after the props are in. Preview with `python3 kit/demo.py <out.html>`. Not yet used in a rendered reel.

## Shared engine (`kit/engine/`)
New videos keep only `work/scene.js` (set, shots, overlays) and a short `work/build.py`; `python3 scripts/new_video.py <slug>` creates both. `engine.py` supplies the page, captions, audio (music ducked under the voice) and `--draft` / `--preview`. `core.js` supplies `stage()`, `M()`, `box()`, `sph()`, `pop()`, procedural props `make.folder|envelope|server|padlock|monitor`, camera `shot()/cam()/pushIn()/pullOut()`, overlays `O()` with `mk mx lab tag stamp stat card ask`, `flash()` and `run()`. It warns in the console about overlapping overlays. `examples/engine-demo/` is the smallest example. Not yet used in a rendered reel.

## Gotchas found in production
- Call `scene.updateMatrixWorld(true)` between updates that read another object's world position (box → bird → props).
- Canvas textures must be re-flagged `needsUpdate` on the first frames (`host.__n` trick), or they render blank in the renderer.
- `three@0.184.0/+esm` from jsdelivr works; keep the import pinned.
- Render: `python build.py 810 1440` then `npx hyperframes render --fps 30 --workers 2 -o ../raw.mp4` (≈18 min for 3,763 frames). A "lint issues" line in the log is not an error.
- `scripts/find_music.py` and `scripts/find_sound.py` need no clone, no API key, no login — they cache a small catalog (CSV) on first run and fetch only the picked tracks straight from `raw.githubusercontent.com`. Verified working 2026-12-22 (both search + download + ffmpeg-validated the result). Use `search --folder "<name>"` (music) or plain `search <words>` (SFX) to filter, then `get <result numbers> --out video/assets/`.
- Checked and rejected 2026-12-22: Uppbeat and Pixabay Music have no download API (Uppbeat's is unreleased; Pixabay's documented API covers images/video only, and its site is bot-walled to plain `curl`/`WebFetch`) — manual browser download only, keep as a last resort, not the default. The `pixabay-music-api` GitHub proxy works technically but ships one shared public API key already exhausted by other users (`429 Limit Exceeded` on every endpoint when tested) — don't depend on it.
- Verify any downloaded file's length with `ffmpeg -i f -f null -` after saving. If using the Epidemic Sound connector instead, note its signed URLs expire within minutes: curl them right after `DownloadSoundEffect` (`--ssl-no-revoke --retry 5 -C -` on Windows).
