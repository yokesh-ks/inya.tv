// One still of every asset in a grid, for review. Built by build.py in this folder.
import { useLayoutEffect } from "react";
import { createRoot, extend } from "@react-three/fiber";
import * as THREE from "three";
import { TEX } from "../core/util.js";
import { ToonScene, Lights } from "../core/shapes.jsx";
import { Model, loadModels } from "../core/Model.jsx";
import logoUrl from "../core/logo-light.svg";

extend(THREE);

const W = 1080, H = 1920, COLS = 4, CW = 270, CH = 320;

// [name, size the model should fill (in its own units), height of its middle, element, tilt towards us]
const items = logo => [
  ["Folder", .2, .07, <Model name="Folder" />],
  ["GlassCase", .36, .13, <Model name="GlassCase" />],
  ["Laptop", .38, .11, <Model name="Laptop" />],
  ["Checklist", .36, .18, <Model name="Checklist" />],
  ["ServerRack", .6, .25, <Model name="ServerRack" />],
  ["BrickWall", .65, .26, <Model name="BrickWall" />],
  ["Globe", .38, .16, <Model name="Globe" ref={o => o && (o.getObjectByName("spin").rotation.y = -1.6)} />],
  ["PaymentCard", .19, .005, <Model name="PaymentCard" />, .9],
  ["GroceryBag", .2, .08, <Model name="GroceryBag" />],
  ["Padlock", .24, .09, <Model name="Padlock" />],
  ["Vault", .28, .11, <Model name="Vault" />],
  ["PasswordChain", .34, .16, <Model name="PasswordChain" />],
  ["MemoryOrb", .34, .1, <Model name="MemoryOrb" />],
  ["Envelope", .2, .005, <Model name="Envelope" />, .9],
  ["ExtensionBadge", .1, .005, <Model name="ExtensionBadge" />],
  ["PermissionTile", .56, 0, <Model name="PermissionTile" icon="card" />],
  ["Robot", 1.2, .52, <Model name="Robot" />],
  ["Desk", 3.2, .5, <Model name="Desk" logo={logo} />],
  ["Monitor", 1.5, .68, <Model name="Monitor" />],
  ["TestGate", 2.2, 1.0, <Model name="TestGate" />],
  ["CheckerBooth", 1.9, .8, <Model name="CheckerBooth" />],
  ["Barrier", 1.5, .5, <Model name="Barrier" position={[-.5, 0, 0]} />],
];

function Ready({ done }) { useLayoutEffect(done, []); return null; }

async function start() {
  const host = window.__scene, canvas = document.getElementById("world");
  const logo = new Image(); logo.src = logoUrl; await logo.decode();
  await loadModels();

  // one world unit is one pixel; each model is scaled to fit its cell
  const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 1, 6000);
  camera.position.set(0, 0, 3000); camera.manual = true;
  const root = createRoot(canvas);
  await root.configure({
    frameloop: "never", flat: true, dpr: 1, camera,
    size: { width: W, height: H, top: 0, left: 0 },
    gl: { antialias: true, preserveDrawingBuffer: true },
  });

  const list = items(logo), labels = document.getElementById("ovl");
  let store;
  await new Promise(ready => {
    store = root.render(
      <ToonScene res={[W, H]}>
        <Lights />
        {list.map(([name, size, middle, element, tilt = .28], i) => {
          const x = (i % COLS) * CW + CW / 2, y = Math.floor(i / COLS) * CH + CH / 2 - 18, s = 210 / size;
          const tag = document.createElement("div");
          tag.className = "name"; tag.textContent = name; tag.style.left = x - CW / 2 + "px"; tag.style.top = y + 140 + "px";
          labels.appendChild(tag);
          return (
            <group key={name} position={[x - W / 2, H / 2 - y, 0]} scale={s} rotation={[tilt, -.42, 0]}>
              <group position-y={-middle}>{element}</group>
            </group>
          );
        })}
        <Ready done={ready} />
      </ToonScene>,
    );
  });
  canvas.style.width = W + "px"; canvas.style.height = H + "px";
  let frames = 0;
  host.render = t => { if (frames++ < 3) for (const tx of TEX) tx.needsUpdate = true; store.getState().advance(t); };
  host.render(0);
  host.ready();
}

start();
