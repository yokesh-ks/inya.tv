// Toon materials: a four-step ramp, a hard highlight band for shiny things, painted
// surface detail, and outlines.
import * as THREE from "three";
import { ctex, hash } from "./util.js";

const ramp = new THREE.DataTexture(new Uint8Array([95, 150, 210, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.generateMipmaps = false; ramp.needsUpdate = true;

const cache = new Map();
/** A new toon material, for anything a video changes (colour, opacity, map). */
export const toon = (color, x = {}) => {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...x });
  m.userData = { kind: "toon" };
  return m;
};
/** Shared matte toon material per colour. */
export const M = color => { if (!cache.has(color)) cache.set(color, toon(color)); return cache.get(color); };

/** Metal, plastic and glass: toon with a hard highlight where the surface faces the light. */
export function shine(color, x = {}, strength = .32) {
  const m = toon(color, x);
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>",
      `float band = dot(normal, normalize(vec3(-.45, .62, .64)));
       outgoingLight += vec3(${strength.toFixed(3)}) * (smoothstep(.93, .945, band) + .4 * smoothstep(.78, .79, band) * (1. - smoothstep(.83, .84, band)));
       #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => "shine" + strength;
  m.userData = { kind: "shine", strength };
  return m;
}
const shineCache = new Map();
export const S = color => { if (!shineCache.has(color)) shineCache.set(color, shine(color)); return shineCache.get(color); };

export const flat = (color, x = {}) => {
  const m = new THREE.MeshBasicMaterial({ color, ...x });
  m.userData = { kind: "flat" };
  return m;
};
export const glass = (color, opacity, x = {}) => flat(color, { transparent: true, opacity, depthWrite: false, ...x });
export const textured = (map, x = {}) => flat(0xffffff, { map, ...x });

// ---------- painted surfaces (seeded, so every render worker paints the same thing)
const textures = new Map();
const once = (key, make) => { if (!textures.has(key)) textures.set(key, make()); return textures.get(key); };
function speckle(g, size, count, amount, streak, seed = 0) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = hash(i + seed + 3) > .5 ? `rgba(255,255,255,${amount})` : `rgba(0,0,0,${amount})`;
    g.fillRect(hash(i + seed) * size, hash(i + seed + 7919) * size, 3 * streak, 3);
  }
}
/** Paper, card, kraft (streak 3) and brushed metal (streak 30). */
export const grain = (base, amount = .06, streak = 1) => once(`g${base}${amount}${streak}`, () =>
  ctex(256, 256, g => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); speckle(g, 256, 1500, amount * .55, streak); }, [1, 1]));
export const wood = (base, repeat = [1, 1]) => once(`w${base}${repeat}`, () => ctex(512, 512, g => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    const y = hash(i + 11) * 512, wave = 3 + hash(i + 2) * 9;
    g.strokeStyle = hash(i + 5) > .5 ? "rgba(60,28,8,.22)" : "rgba(255,225,180,.16)"; g.lineWidth = 1 + hash(i + 8) * 5;
    g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + wave, 340, y - wave, 512, y); g.stroke();
  }
}, repeat));
/** A toon material carrying a painted surface. */
export const painted = (map, x = {}, shiny = false) => (shiny ? shine : toon)(0xffffff, { map, ...x });

/** A soft round contact shadow. */
export const shadowTexture = () => once("shadow", () => ctex(128, 128, g => {
  const r = g.createRadialGradient(64, 64, 8, 64, 64, 64);
  r.addColorStop(0, "rgba(0,0,0,.45)"); r.addColorStop(.6, "rgba(0,0,0,.25)"); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
}));

// ---------- outlines: the back faces pushed out in screen space
export const outlineMaterial = (w, h, px = 3) => new THREE.ShaderMaterial({
  uniforms: { px: { value: px }, res: { value: new THREE.Vector2(w, h) }, col: { value: new THREE.Color(0x12101a) } },
  vertexShader: `attribute vec3 onorm; uniform float px; uniform vec2 res;
    void main(){ vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      vec3 n = normalize(normalMatrix * onorm); vec2 d = (projectionMatrix * vec4(n, 0.0)).xy; float l = length(d);
      d = l > 1e-5 ? d / l : vec2(0.0); c.xy += d * px / res * 2.0 * c.w; gl_Position = c; }`,
  fragmentShader: `uniform vec3 col; void main(){ gl_FragColor = vec4(col, 1.0); }`,
  side: THREE.BackSide });

/** Smoothed normals, so outlines stay closed on hard edges. */
export function onorm(geo) {
  if (geo.attributes.onorm) return geo;
  const p = geo.attributes.position, n = geo.attributes.normal, map = new Map();
  const key = i => Math.round(p.getX(i) * 1e4) + "," + Math.round(p.getY(i) * 1e4) + "," + Math.round(p.getZ(i) * 1e4);
  for (let i = 0; i < p.count; i++) { const k = key(i), a = map.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); map.set(k, a); }
  const arr = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const a = map.get(key(i)), l = Math.hypot(...a) || 1; arr.set([a[0] / l, a[1] / l, a[2] / l], i * 3); }
  geo.setAttribute("onorm", new THREE.BufferAttribute(arr, 3));
  return geo;
}
