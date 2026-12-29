// Shared build-up engine. engine.py inlines this, then props (optional), then the video's scene.js.
// In scope: THREE, host (= window.__scene), D = { E: word anchors, end }, RW, RH.
const E = D.E, PI = Math.PI;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, eIn = t => t * t * t;
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const backOut = x => { const c = 1.9, y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("world"), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, .02, 400);

// ---------- toon materials + screen-space outlines
const GM = new THREE.DataTexture(new Uint8Array([105, 185, 255]), 3, 1, THREE.RedFormat);
GM.minFilter = GM.magFilter = THREE.NearestFilter; GM.generateMipmaps = false; GM.needsUpdate = true;
const MC = new Map();
const M = c => MC.get(c) || MC.set(c, new THREE.MeshToonMaterial({ color: c, gradientMap: GM })).get(c);
const OLM = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  uniforms: { px: { value: 4 * RW / 1080 }, res: { value: new THREE.Vector2(RW, RH) }, col: { value: new THREE.Color(0x1d1a1f) } },
  vertexShader: `attribute vec3 onorm; uniform float px; uniform vec2 res;
    void main(){ vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      vec3 n = normalize(normalMatrix * onorm); vec2 d = (projectionMatrix * vec4(n, 0.0)).xy; float l = length(d);
      d = l > 1e-5 ? d / l : vec2(0.0); c.xy += d * px / res * 2.0 * c.w; gl_Position = c; }`,
  fragmentShader: `uniform vec3 col; void main(){ gl_FragColor = vec4(col, 1.0); }` });
function onorm(geo) {
  if (geo.attributes.onorm) return;
  const p = geo.attributes.position, n = geo.attributes.normal, map = new Map();
  const key = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join();
  for (let i = 0; i < p.count; i++) { const a = map.get(key(i)) || V(0, 0, 0); map.set(key(i), a.add(V(n.getX(i), n.getY(i), n.getZ(i)))); }
  const arr = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) map.get(key(i)).clone().normalize().toArray(arr, i * 3);
  geo.setAttribute("onorm", new THREE.BufferAttribute(arr, 3));
}
function addOutlines() {
  const list = []; scene.traverse(o => { if (o.isMesh && o.userData.ol && !o.userData.olDone) list.push(o); });
  for (const o of list) { onorm(o.geometry); o.add(new THREE.Mesh(o.geometry, OLM)); o.userData.olDone = true; }
}

// ---------- builders
const TEX = [];
function ctex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; TEX.push(t); return t;
}
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, ol = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.userData.ol = ol; m.castShadow = ol; m.receiveShadow = true; parent.add(m); return m;
}
function rbox(w, h, d, r = .04) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new THREE.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, v = V(0, 0, 0);
  const row = (a, size) => Math.abs(a) < size / 2 - 1e-6 ? Math.sign(a) * (size / 2 - r) : a;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); v.set(row(v.x, w), row(v.y, h), row(v.z, d));
    const c = V(clamp(v.x, r - w / 2, w / 2 - r), clamp(v.y, r - h / 2, h / 2 - r), clamp(v.z, r - d / 2, d / 2 - r));
    const n = v.clone().sub(c); if (n.lengthSq() > 1e-12) n.setLength(r);
    p.setXYZ(i, c.x + n.x, c.y + n.y, c.z + n.z);
  }
  g.computeVertexNormals(); return g;
}
// A flat shape from [x, y] points with rounded corners, given a little thickness.
function plate(points, depth, color, parent, z = 0, radius = .03) {
  const s = new THREE.Shape(), n = points.length, pt = i => new THREE.Vector2(...points[(i + n) % n]);
  for (let i = 0; i < n; i++) {
    const c = pt(i), towards = o => c.clone().add(o.sub(c).setLength(Math.min(radius, c.distanceTo(pt(i + 1)) / 2, c.distanceTo(pt(i - 1)) / 2)));
    const a = towards(pt(i - 1)), b = towards(pt(i + 1));
    i ? s.lineTo(a.x, a.y) : s.moveTo(a.x, a.y);
    s.quadraticCurveTo(c.x, c.y, b.x, b.y);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelThickness: .006, bevelSize: .006, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  return mesh(g, color.isMaterial ? color : M(color), 0, 0, z, parent);
}
const box = (w, h, d, color, x, y, z, parent = scene, r = .03) => mesh(rbox(w, h, d, r), M(color), x, y, z, parent);
const sph = (radius, color, x, y, z, parent = scene) => mesh(new THREE.SphereGeometry(radius, 24, 16), M(color), x, y, z, parent);

// ---------- set and lights
const THEMES = {
  day: { sky: 0xcfe3ee, floor: 0xe9e4d8, hemi: [0xffffff, 0x8a7f70, 1.4], sun: [0xfff1dc, 1.7] },
  dark: { sky: 0x232a3a, floor: 0x2f3a52, hemi: [0x8fb6ff, 0x12131c, 1.1], sun: [0xdfeeff, 1.3] },
};
function stage(name = "day") {
  const th = THEMES[name];
  scene.background = new THREE.Color(th.sky);
  scene.add(new THREE.HemisphereLight(...th.hemi));
  const sun = new THREE.DirectionalLight(...th.sun); sun.position.set(4, 8, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); scene.add(sun);
  mesh(new THREE.PlaneGeometry(80, 80), M(th.floor), 0, 0, 0, scene, false).rotation.x = -PI / 2;
}

// Pop an object in at time a (from its base), and optionally out at b.
function pop(obj, t, a, b = 1e9) {
  const s = t < a ? 0 : backOut(clamp((t - a) / .35)) * (1 - ease(clamp((t - b) / .25)));
  obj.visible = s > .001; obj.scale.setScalar(Math.max(s, .001));
}

// ---------- camera: each preset frames a whole subject, so nothing is cropped
const FRAMING = { wide: [.75, 36], medium: [.85, 34], closeup: [.9, 30] }; // [share of the frame width, fov]
function shot(kind, subject, { dir = [.35, .4, 1], lift = 0 } = {}) {
  const [fill, fov] = FRAMING[kind], bounds = new THREE.Box3().setFromObject(subject);
  if (bounds.isEmpty()) throw new Error("shot(): subject has no size. Set shots up before pop() hides it.");
  const centre = bounds.getCenter(V(0, 0, 0)), radius = bounds.getSize(V(0, 0, 0)).length() / 2;
  const halfWidth = Math.atan(Math.tan(fov * PI / 360) * camera.aspect);
  const centreAim = centre.clone().add(V(0, lift, 0));
  const p = V(...dir).normalize().multiplyScalar(radius / Math.sin(halfWidth * fill)).add(centreAim);
  return { p, l: centreAim, f: fov };
}
const mix = (a, b, u) => ({ p: a.p.clone().lerp(b.p, u), l: a.l.clone().lerp(b.l, u), f: lerp(a.f, b.f, u) });
const MOVES = []; // { t, from, to, over, glide }
// cam(3.2, shot(...))                       glide to a shot at 3.2 s and hold
// cam(3.2, shot(...), { to: shot(...), over: 2 })   push in or pull out between two shots
function cam(t, from, { to = from, over = 1, glide = .8 } = {}) { MOVES.push({ t, from, to, over, glide }); MOVES.sort((a, b) => a.t - b.t); }
const pushIn = (t, subject, opts = {}) => cam(t, shot("medium", subject, opts), { to: shot("closeup", subject, opts), over: opts.over || 2 });
const pullOut = (t, subject, opts = {}) => cam(t, shot("medium", subject, opts), { to: shot("wide", subject, opts), over: opts.over || 2 });
function camAt(t) {
  let i = 0; while (i < MOVES.length - 1 && MOVES[i + 1].t <= t) i++;
  const at = j => mix(MOVES[j].from, MOVES[j].to, ease(clamp((t - MOVES[j].t) / MOVES[j].over)));
  const m = MOVES[i];
  return i && t - m.t < m.glide ? mix(at(i - 1), at(i), sm(0, 1, (t - m.t) / m.glide)) : at(i);
}

// ---------- overlays (DOM, projected from 3D anchors, kept clear of captions and app buttons)
const ovl = document.getElementById("ovl"), flashEl = document.getElementById("flash"), grain = document.getElementById("grain"), OVS = [], FLASHES = [];
function O(html, a, b, pos, o = {}) {
  const d = document.createElement("div"); d.className = "ov"; d.innerHTML = html; ovl.insertBefore(d, flashEl); OVS.push({ d, a, b, pos, o }); return d;
}
const above = (obj, dy = -60) => () => {
  const bounds = new THREE.Box3().setFromObject(obj), v = bounds.getCenter(V(0, 0, 0)); v.y = bounds.max.y; v.project(camera);
  return [clamp((v.x + 1) / 2 * 1080, 240, 840), clamp((1 - v.y) / 2 * 1920 + dy, 190, 1000)];
};
const FX = (x, y) => () => [x, y];
const lab = (txt, cls = "") => `<div class="lab ${cls}">${txt}</div>`;
const mx = (txt, cls = "") => `<div class="r2"><div class="mk x">✕</div>${lab(txt, cls)}</div>`;
const mk = (txt, cls = "") => `<div class="r2"><div class="mk ok">✓</div>${lab(txt, cls)}</div>`;
const stamp = txt => `<div class="stamp">${txt}</div>`;
const tag = txt => `<div class="pill tag">${txt}</div>`;
const stat = (big, small) => `<div class="card stat"><b>${big}</b><span>${small}</span></div>`;
const card = (title, rows) => `<div class="card">${title ? `<h4>${title}</h4>` : ""}${rows.map(r => `<div class="row" data-t="${r[0]}"><div class="tk">✓</div>${r[1]}</div>`).join("")}</div>`;
const ask = (q, a, b) => `<div class="card ask"><div class="q">${q}</div><div class="r2"><div class="pill">${a}</div><div class="pill">${b}</div></div></div>`;
const flash = (t, strength = .35) => FLASHES.push([t, strength]);
function updateOverlays(t) {
  for (const it of OVS) {
    if (t < it.a - .01 || t > it.b + .25) { it.d.style.opacity = 0; continue; }
    const i = clamp((t - it.a) / .26), o = clamp((t - it.b) / .2), [x, y] = it.pos();
    const s = (it.o.slam ? lerp(2.3, 1, eIn(i)) : backOut(i)) * (1 - o * .15);
    it.d.style.opacity = Math.min(1, i * 4) * (1 - o);
    it.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${it.o.rot || 0}deg)`;
    it.d.querySelectorAll("[data-t]").forEach(r => r.classList.toggle("on", t >= +r.dataset.t));
  }
  let f = 0; for (const [at, k] of FLASHES) if (t >= at && t < at + .4) f = Math.max(f, k * (1 - (t - at) / .4)); flashEl.style.opacity = f;
  grain.style.transform = `translate(${Math.floor(hash(Math.floor(t * 12)) * 40) - 20}px,${Math.floor(hash(Math.floor(t * 12) + 3) * 40) - 20}px)`;
}

// ---------- procedural props: origin at the base, so pop() grows them from the floor
function group(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }
const make = {
  folder({ x = 0, y = 0, z = 0, color = 0xf2b530, front = 0xffd459, to = scene } = {}) {
    const g = group(to, x, y, z);
    plate([[-.3, 0], [.3, 0], [.3, .38], [.01, .38], [-.045, .44], [-.3, .44]], .022, color, g, -.045); // back, with its tab
    plate([[-.265, .03], [.25, .03], [.25, .41], [-.265, .41]], .006, 0xd9e2ee, g, -.02, .012).rotation.z = .025; // papers
    const sheet = plate([[-.255, .03], [.265, .03], [.265, .385], [-.255, .385]], .006, 0xfffdf4, g, -.004, .012);
    for (const [line, width] of [[.352, .3], [.325, .22]]) box(width, .011, .004, 0x8a93a8, -.215 + width / 2, line, .006, sheet, .002);
    const cover = group(g, 0, .004, .03); cover.rotation.x = .12; // front cover leans open
    plate([[-.31, 0], [.31, 0], [.31, .3], [-.31, .3]], .022, front, cover);
    box(.2, .07, .006, 0xfffdf4, 0, .15, .02, cover, .003);
    box(.13, .012, .004, 0x8a93a8, 0, .15, .026, cover, .002);
    return g;
  },
  envelope({ x = 0, y = 0, z = 0, color = 0xfffdf4, to = scene } = {}) {
    const g = group(to, x, y, z); box(.56, .36, .05, color, 0, .18, 0, g);
    for (const s of [-1, 1]) box(.33, .025, .02, 0x8a93a8, s * .14, .255, .035, g, .008).rotation.z = s * .52;
    sph(.05, 0xff5a5a, 0, .18, .045, g); return g;
  },
  server({ x = 0, y = 0, z = 0, color = 0x4a5266, to = scene } = {}) {
    const g = group(to, x, y, z); box(.55, 1.2, .45, color, 0, .6, 0, g);
    for (let i = 0; i < 5; i++) { box(.45, .14, .03, 0x2b3142, 0, .2 + i * .2, .23, g, .01); sph(.022, 0x7be08a, .17, .2 + i * .2, .255, g); }
    return g;
  },
  padlock({ x = 0, y = 0, z = 0, color = 0xffd84a, to = scene } = {}) {
    const g = group(to, x, y, z); box(.36, .3, .14, color, 0, .15, 0, g, .05);
    mesh(new THREE.TorusGeometry(.12, .035, 10, 24, PI), M(0x9aa3b4), 0, .34, 0, g);
    for (const s of [-1, 1]) box(.07, .07, .07, 0x9aa3b4, s * .12, .31, 0, g, .02);
    sph(.035, 0x2b2733, 0, .17, .08, g); return g;
  },
  monitor({ x = 0, y = 0, z = 0, color = 0x2b2733, screen = 0x8fdcff, to = scene } = {}) {
    const g = group(to, x, y, z); box(.3, .03, .2, color, 0, .015, 0, g, .012); box(.07, .16, .05, color, 0, .1, 0, g);
    box(.72, .45, .06, color, 0, .38, 0, g); box(.64, .37, .02, screen, 0, .38, .035, g, .008); return g;
  },
};

// Warnings for framing and overlay collisions, printed by `hyperframes check` and the browser console.
function audit() {
  camera.updateProjectionMatrix();
  MOVES.forEach(m => {
    const c = m.to; camera.position.copy(c.p); camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l); camera.updateMatrixWorld();
    const d = c.p.distanceTo(c.l); if (d < .3) console.warn(`framing at ${m.t}s: camera is very close (${d.toFixed(2)})`);
  });
  OVS.forEach((a, i) => OVS.slice(i + 1).forEach(b => {
    const from = Math.max(a.a, b.a), to = Math.min(a.b, b.b); if (to - from < .2) return;
    host.render((from + to) / 2);
    const r = a.d.firstElementChild.getBoundingClientRect(), s = b.d.firstElementChild.getBoundingClientRect();
    if (r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom) console.warn(`overlays overlap at ${from.toFixed(1)}s: "${a.d.textContent.trim()}" and "${b.d.textContent.trim()}"`);
  }));
}

// scene.js ends with run(t => { ...per-frame changes... })
function run(update = () => {}) {
  addOutlines();
  if (!MOVES.length) throw new Error("no camera moves: call cam(), pushIn() or pullOut() in scene.js");
  let frames = 0;
  host.render = t => {
    if (++frames <= 3) for (const tx of TEX) tx.needsUpdate = true; // canvas textures can render blank on the first frames
    update(t);
    const c = camAt(t); camera.position.copy(c.p); camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l);
    scene.updateMatrixWorld(true);
    renderer.render(scene, camera);
    updateOverlays(t);
  };
  host.shots = MOVES.map(m => m.t + Math.min(m.over, 1.2)); audit(); host.render(0); host.ready();
}
