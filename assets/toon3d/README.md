# toon3d

InyaTv's own toon 3D assets, written in React Three Fiber. Use these before building a new model in a production.

![Every asset](gallery/gallery.png)

## Use it

Install once:

```bash
npm ci --prefix assets/toon3d
```

In a production's `build.py`, bundle the scene with `bundle.py` (the docstring there has the lines). In the scene:

```jsx
import { ToonScene, Lights } from "@toon3d/core/shapes.jsx";
import { Model, loadModels } from "@toon3d/core/Model.jsx";

await loadModels();   // before the first frame

<ToonScene res={[1080, 1920]}>
  <Lights />
  <Model name="Vault" position={[0, 0.93, -1]} />
</ToonScene>
```

A plain three.js scene (no React) imports `loadModels` and `build` from `@toon3d/core/load.js`:
`scene.add(build("Robot", { color: 0xff9f43 }))`.

## The .glb files

`models/*.glb` open in Blender or any glTF viewer. They hold shapes, named parts, colours and textures. glTF has no toon shading, so there they look plain: `core/Model.jsx` adds the toon ramp, highlight band, outlines and redrawable textures when it loads them.

The files are built from `source/*.jsx`:

```bash
python3 assets/toon3d/export.py
```

Change the source and export again. A hand edit to a `.glb` is overwritten by the next export.

## Rules

- A model stands on its origin (the table notes the centred ones) and is sized for a desk that is 0.93 high.
- A model holds no video timing. The production moves, scales and animates it, and finds moving parts with `ref.current.getObjectByName(...)`.
- Real-world colours, from `core/palette.js`. Cyan belongs to the agent.
- Anything seeded or random uses `hash()`, so a frame always draws the same way.

## Catalogue

| Model | What it is | Options and named parts |
|---|---|---|
| `Folder` | manila folder with papers | |
| `GlassCase` | clear sandbox case | |
| `Laptop` | silver laptop with a terminal | `lines`; `cursor` |
| `Checklist` | ticked list on a stand | `items` |
| `ServerRack` | six-unit rack | `crack` |
| `BrickWall` | red brick firewall | |
| `Globe` | blue and green globe | `spin`, `sphere`, `data` |
| `PaymentCard` | navy bank card, flat | |
| `GroceryBag` | kraft bag with bread and greens | |
| `Padlock` | brass padlock | |
| `Vault` | gunmetal safe | `knob`, `expiry`, `wheel` |
| `PasswordChain` | lock plate on a chain | |
| `MemoryOrb` | amber orb | `orb`, `words` |
| `Envelope` | cream envelope, flat | `flap` |
| `ExtensionBadge` | red puzzle piece (origin at its centre) | |
| `PermissionTile` | wall tile (origin at its centre) | `icon`, `state`; `plate` |
| `Robot` | the agent | `color`, `badge`; `body`, `chest`, `head`, `eyes`, `faceScreen`, `shoulderL/R`, `elbowL/R`, `badge` |
| `Desk` | wooden desk | `logo` (an `Image`; `core/logo-light.svg` suits its dark panel) |
| `Monitor` | large screen on a stand | `screen` (redraw with `code`, `ok\|TEXT`, `bad\|TEXT`, `info\|TEXT`) |
| `TestGate` | walk-through gate with a signal lamp | `lamp` |
| `CheckerBooth` | wooden booth with a red roof | |
| `Barrier` | stop barrier (origin at the post) | `boom` |
| `WaterTower` | town water tower on braced legs | `label` |
| `CoolingTower` | concrete cooling tower in a basin | `water` |
| `Room` | dark floor and walls (not in the gallery) | |

Every standing model also takes `shadow={false}`.

## Add a model

1. Add `source/Name.jsx`, built from `core/shapes.jsx` and `core/materials.js`.
2. Add it to the list in `export/main.jsx`, to `FILES` in `core/Model.jsx` and to the table above.
3. Run `python3 assets/toon3d/export.py`.
4. Add it to `gallery/main.jsx`, run `python3 assets/toon3d/gallery/build.py` and look at `gallery/gallery.png`.
