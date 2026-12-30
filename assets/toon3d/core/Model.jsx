// Loads models/*.glb and gives them the toon look back: a .glb holds shapes, colours and
// textures, while the ramp, the highlight band, live textures and outlines are added here.
//
//   await loadModels();              // once, before the first frame
//   <Model name="Vault" />           // inside <ToonScene>
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { toon, shine, flat, textured } from "./materials.js";
import { useOutlines, edgeFor } from "./shapes.jsx";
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

const FILES = {
  Folder, GlassCase, Laptop, Checklist, ServerRack, Globe, BrickWall, PaymentCard, GroceryBag, Padlock, MemoryOrb,
  PasswordChain, Vault, Envelope, ExtensionBadge, PermissionTile, Robot, Desk, Room,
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
function build(name, options, outlines) {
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

/** Options: icon, state (PermissionTile), lines (Laptop), items (Checklist), logo (Desk),
 *  color and badge (Robot), shadow={false}. Other props go on the group. */
export const Model = forwardRef(function Model({ name, icon, state, lines, items, logo, color, badge, shadow, ...props }, ref) {
  const outlines = useOutlines();
  const object = useMemo(() => build(name, { icon, state, lines, items, logo, color, badge, shadow }, outlines),
    [name, icon, state, lines && lines.join(), items, logo, color, badge, shadow, outlines]);
  return <group ref={ref} {...props}><primitive object={object} /></group>;
});
