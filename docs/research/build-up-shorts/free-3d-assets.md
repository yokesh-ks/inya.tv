# Free 3D resources for the video pipeline

Checked 29 December 2026. Nothing was downloaded. Licences change, so read the licence file that comes with each download.

## The rule that matters most

`yokesh-ks/inya.tv` is a public repo. A licence can let us use a model in a video but not share the file.

- **CC0:** the file may be committed.
- **Anything else:** keep the file out of git (a folder listed in `.gitignore`), and commit only a manifest with its name, link and licence.

## 3D models

| Source | What it has | Licence | Commit file? | Download | Checked |
|---|---|---|---|---|---|
| [Kenney](https://kenney.nl/assets) | Low-poly kits: furniture, city, props | CC0, no credit needed | Yes | Per kit | [Official support page](https://kenney.nl/support) |
| [KayKit](https://kaylousberg.itch.io/) | Furniture, city, prototype, rigged characters and animations. OBJ, FBX, GLTF | Free packs CC0; asks people not to resell unmodified copies | Yes, after checking the pack | itch.io, name your price; some extras paid | Search results only |
| [Quaternius](https://quaternius.com/) | Characters, animals, vehicles, nature | Each kit is CC0 or [QAL](https://quaternius.com/license.html). No credit needed | CC0 kits yes, QAL kits no | Per kit; check for GLB/GLTF | Official FAQ and licence |
| [Poly Pizza](https://poly.pizza/) | 10,800+ models from many authors | Set per model: CC0 or CC-BY (credit required) | CC0 yes; CC-BY yes with credit recorded | FBX/GLTF | One model page read (CC-BY). Terms page not read |
| [threejsassets free](https://threejsassets.com/assets/free) | 1,529 GLB files, Draco-compressed, low-poly | [Free Commercial License](https://threejsassets.com/license#free-asset-license): videos allowed, no credit | **No.** Sharing or redistributing the files is banned | Needs a sign-in | Official licence |
| [Poly Haven](https://polyhaven.com/models) | Realistic models | CC0 | Yes | Direct | Search results quoting its licence |

## Textures, lighting and animation

| Source | What it has | Licence | Note | Checked |
|---|---|---|---|---|
| [ambientCG](https://ambientcg.com/) | PBR materials, HDRIs, some models | CC0; raw files may be included in a project | Has an API | [Official licence](https://docs.ambientcg.com/license/) |
| [Poly Haven](https://polyhaven.com/) | HDRIs, textures | CC0 | For the realistic look only | Search results quoting its licence |
| [Mixamo](https://www.mixamo.com/) | Character rigs and animations | Royalty-free; raw files may not be redistributed | Keep out of git. Needs an Adobe account | [Official FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) via search; redistribution detail from forum posts |

## Fit with our toon style

1. **Kenney and KayKit** first: CC0, consistent low-poly style, safe to commit.
2. **Quaternius** for characters and animals.
3. **Poly Pizza** to fill gaps. Prefer CC0.
4. **threejsassets** for one-off props, kept out of git. Draco files need `DRACOLoader` as well as `GLTFLoader`.
5. **ambientCG and Poly Haven** only if we try the realistic look.

Flat toon materials and outlines can be applied to any of these when loading. This has not been tested in our scene.

## Not covered

Sketchfab, TurboSquid and similar mixed marketplaces (licences vary by upload). Music and sound are already handled by `scripts/find_music.py` and `scripts/find_sound.py`.

## From Fasani/three-js-resources

[This list](https://github.com/Fasani/three-js-resources) was last updated in October 2021, so parts are out of date:

- `poly.google.com` has shut down. Poly Pizza hosts many of the Google Poly models.
- HDRI Haven, Texture Haven and 3D Model Haven are now [Poly Haven](https://polyhaven.com/).

Possibly useful and not covered above. None of their licences have been checked:

| Resource | Possible use |
|---|---|
| [nidorx/matcaps](https://github.com/nidorx/matcaps) | Cheap glossy or metal looks without extra lights |
| [EffectTextureMaker](https://mebiusbox.github.io/contents/EffectTextureMaker) | Textures for sparks and glows |
| [glTF viewer](https://gltf-viewer.donmccurdy.com/) | Preview a model before using it |
| [Blender](https://www.blender.org/) | Edit or recolour models |

## Manifest fields for each asset

Name, source link, author, licence, date downloaded, file path, committed (yes or no), credit line if CC-BY.
