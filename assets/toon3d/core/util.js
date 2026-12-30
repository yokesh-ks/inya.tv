// Maths and canvas textures. Everything is a pure function of its inputs, so any frame
// of a video can be drawn on its own.
import * as THREE from "three";

export const PI = Math.PI;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, eOut = t => 1 - Math.pow(1 - t, 3), eIn = t => t * t * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const bump = (t, a, b, r = .2) => sm(a, a + r, t) * (1 - sm(b - r, b, t));
export const backOut = x => { const c = 1.9, y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };
export const V = (x, y, z) => new THREE.Vector3(x, y, z), vl = (a, b, t) => a.clone().lerp(b, t);
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const wpos = o => o.getWorldPosition(new THREE.Vector3());
/** Scale for a prop that pops in at `a`. */
export const pop = (t, a, d = .35) => Math.max(backOut(seg(t, a, a + d)) + .0001, .0001);

export const TEX = [];
export function ctex(w, h, draw, rep) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); }
  t.userData = { c, draw }; draw(c.getContext("2d"), w, h); TEX.push(t); return t;
}
export function redraw(t, ...a) { const { c, draw } = t.userData; draw(c.getContext("2d"), c.width, c.height, ...a); t.needsUpdate = true; }
