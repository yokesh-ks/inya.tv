// Loads models/*.glb and gives them the toon look back. No React here, so a plain three.js
// scene can use it: `await loadModels()`, then `scene.add(build("Robot", { color }))`.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { toon, shine, flat, textured } from "./materials.js";
import { edgeFor } from "./edges.js";
import { liveTexture } from "./live.js";
import { ctex } from "./util.js";
import Folder from "../models/Folder.glb";
import GlassCase from "../models/GlassCase.glb";
import Laptop from "../models/Laptop.glb";
import Checklist from "../models/Checklist.glb";
import ServerRack from "../models/ServerRack.glb";
import Globe from "../models/Globe.glb";
import BrickWall from "../models/BrickWall.glb";
import PaymentCard from "../models/PaymentCard.glb";
import GroceryBag from "../models/GroceryBag.glb";
import Padlock from "../models/Padlock.glb";
import MemoryOrb from "../models/MemoryOrb.glb";
import PasswordChain from "../models/PasswordChain.glb";
import Vault from "../models/Vault.glb";
import Envelope from "../models/Envelope.glb";
import ExtensionBadge from "../models/ExtensionBadge.glb";
import PermissionTile from "../models/PermissionTile.glb";
import Robot from "../models/Robot.glb";
import Desk from "../models/Desk.glb";
import Room from "../models/Room.glb";
import Monitor from "../models/Monitor.glb";
import TestGate from "../models/TestGate.glb";
import CheckerBooth from "../models/CheckerBooth.glb";
import Barrier from "../models/Barrier.glb";

import WaterTower from "../models/WaterTower.glb";
import CoolingTower from "../models/CoolingTower.glb";

const FILES = {
  Folder, GlassCase, Laptop, Checklist, ServerRack, Globe, BrickWall, PaymentCard, GroceryBag, Padlock, MemoryOrb,
  PasswordChain, Vault, Envelope, ExtensionBadge, PermissionTile, Robot, Desk, Room, Monitor, TestGate, CheckerBooth, Barrier, WaterTower, CoolingTower,
};
const loaded = {};

export async function loadModels() {
  const loader = new GLTFLoader();
  await Promise.all(Object.entries(FILES).map(async ([name, bytes]) => {
    const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    loaded[name] = (await loader.parseAsync(data, "")).scene;
  }));
}

function material(src, options) {
  const { kind, strength, live, role, depthWrite = true } = src.userData;
  let map = src.map;
  if (live === "logo") map = options.logo ? ctex(1540, 420, g => g.drawImage(options.logo, 0, 0, 1540, 420)) : src.map;
  else if (live) map = liveTexture(live, options);
  const color = role === "shell" && options.color !== undefined ? new THREE.Color(options.color) : src.color.clone();
  const x = { map, transparent: src.transparent, opacity: src.opacity, side: src.side, depthWrite };
  const out = kind === "flat" ? (live === "logo" ? textured(map, { ...x, toneMapped: false }) : flat(color, x))
    : kind === "shine" ? shine(color, { ...x, emissive: src.emissive }, strength) : toon(color, { ...x, emissive: src.emissive });
  out.userData = { ...src.userData };
  return out;
}

/** A private copy of a loaded model: its own materials, so one instance can be animated. */
export function build(name, options = {}, outlines = null) {
  if (!loaded[name]) throw new Error(`call loadModels() before using <Model name="${name}">`);
  const root = loaded[name].clone(true), made = new Map(), meshes = [];
  root.traverse(o => { if (o.material) meshes.push(o); });
  for (const o of meshes) {
    if (o.isLine) { o.material = o.material.clone(); continue; }
    if (!made.has(o.material)) made.set(o.material, material(o.material, options));
    o.material = made.get(o.material);
    if (o.userData.ol && outlines) o.add(new THREE.Mesh(o.geometry, edgeFor(o.geometry, outlines)));
  }
  root.traverse(o => { if (o.userData.shadow && options.shadow === false) o.visible = false; });
  if (options.badge === false) root.getObjectByName("badgeMount").visible = false;
  return root;
}

