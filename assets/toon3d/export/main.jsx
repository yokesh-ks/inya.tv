// Builds every model from source/ and writes it out as .glb. Run by export.py.
import { useLayoutEffect } from "react";
import { createRoot, extend } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import Folder from "../source/Folder.jsx";
import GlassCase from "../source/GlassCase.jsx";
import Laptop from "../source/Laptop.jsx";
import Checklist from "../source/Checklist.jsx";
import ServerRack from "../source/ServerRack.jsx";
import Globe from "../source/Globe.jsx";
import BrickWall from "../source/BrickWall.jsx";
import PaymentCard from "../source/PaymentCard.jsx";
import GroceryBag from "../source/GroceryBag.jsx";
import Padlock from "../source/Padlock.jsx";
import MemoryOrb from "../source/MemoryOrb.jsx";
import PasswordChain from "../source/PasswordChain.jsx";
import Vault from "../source/Vault.jsx";
import Envelope from "../source/Envelope.jsx";
import ExtensionBadge from "../source/ExtensionBadge.jsx";
import PermissionTile from "../source/PermissionTile.jsx";
import Robot from "../source/Robot.jsx";
import Desk from "../source/Desk.jsx";
import Room from "../source/Room.jsx";
import Monitor from "../source/Monitor.jsx";
import TestGate from "../source/TestGate.jsx";
import CheckerBooth from "../source/CheckerBooth.jsx";
import Barrier from "../source/Barrier.jsx";
import WaterTower from "../source/WaterTower.jsx";
import CoolingTower from "../source/CoolingTower.jsx";
import logoUrl from "../core/logo-light.svg";

extend(THREE);

const models = logo => ({
  Folder, GlassCase, Laptop, Checklist, ServerRack, Globe, BrickWall, PaymentCard, GroceryBag, Padlock, MemoryOrb,
  PasswordChain, Vault, Envelope, ExtensionBadge, PermissionTile, Robot, Desk: p => <Desk {...p} logo={logo} />, Room, Monitor, TestGate, CheckerBooth, Barrier, WaterTower, CoolingTower,
});

/** A plain glTF material that any viewer can show; the loader turns it back into toon. */
function portable(m) {
  if (m.isLineBasicMaterial) return m;
  const extras = { ...m.userData, depthWrite: m.depthWrite };
  const common = { color: m.color, map: m.map, transparent: m.transparent, opacity: m.opacity, side: m.side };
  const out = extras.kind === "flat" ? new THREE.MeshBasicMaterial(common)
    : new THREE.MeshStandardMaterial({ ...common, emissive: m.emissive, metalness: 0, roughness: extras.kind === "shine" ? .35 : 1 });
  out.userData = extras;
  return out;
}

function Ready({ done }) { useLayoutEffect(done, []); return null; }

async function start() {
  const logo = new Image(); logo.src = logoUrl; await logo.decode();
  const root = createRoot(document.createElement("canvas"));
  await root.configure({ frameloop: "never", size: { width: 16, height: 16, top: 0, left: 0 } });
  const list = models(logo), groups = {};
  await new Promise(done => root.render(
    <>
      {Object.entries(list).map(([name, Model]) => (
        <group key={name} name={name} ref={g => { if (g) groups[name] = g; }}><Model /></group>
      ))}
      <Ready done={done} />
    </>,
  ));
  const files = {};
  for (const [name, group] of Object.entries(groups)) {
    const copy = group.clone(true), made = new Map();
    copy.traverse(o => {
      if (!o.material) return;
      if (!made.has(o.material)) made.set(o.material, portable(o.material));
      o.material = made.get(o.material);
    });
    const bytes = new Uint8Array(await new GLTFExporter().parseAsync(copy, { binary: true, onlyVisible: false }));
    let text = "";
    for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
    files[name] = btoa(text);
  }
  await fetch("/done", { method: "POST", body: JSON.stringify(files) });
}

start().catch(e => fetch("/done", { method: "POST", body: "ERROR " + e.stack }));
