// ================= DATA CENTRE vs TOWN: one outdoor world =================
const SKY = new THREE.Color(0xbfe6f5), HOT = new THREE.Color(0xf7c493), NIGHT = new THREE.Color(0x9fb4d8);
scene.fog = new THREE.Fog(SKY.getHex(), 18, 46);
const hemi = new THREE.HemisphereLight(0xffffff, 0x8a9a70, 1.55); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff2d8, 1.5); key.position.set(-3, 7, 5); scene.add(key);

const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, ol = true, s = 18) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, parent, ol);
const flat = (w, d, color, x, y, z, parent = scene) => { const m = mesh(new THREE.PlaneGeometry(w, d), M(color), x, y, z, parent, false); m.rotation.x = -PI / 2; return m; };
// pop-in: everything "added" uses this
const pop = (g, t, at, out) => { let s = backOut(seg(t, at, at + .4)); if (out !== undefined) s *= 1 - sm(out, out + .3, t); g.visible = s > .001; g.scale.setScalar(Math.max(s, .001)); };

// ---------- ground, road, grass, trees, hills, clouds
flat(70, 70, 0xa9d68a, 0, -.01, -6);
flat(14, .9, 0x9ea3ad, -1, .002, 2.7);
for (let i = 0; i < 9; i++) flat(.45, .07, 0xfff4d6, -7 + i * 1.5, .004, 2.7);
for (let i = 0; i < 150; i++) { const x = hash(i) * 20 - 10, z = hash(i + 300) * 16 - 11; if (Math.abs(x) < 4.4 && z > -3.2 && z < 3.3) continue; const c = mesh(new THREE.ConeGeometry(.05, .14, 5), M(0x86c270), x, .06, z, scene, false); c.rotation.y = hash(i + 9) * 6; }
function tree(x, z, s = 1) { const g = grp(x, 0, z); g.scale.setScalar(s); cyl(.06, .08, .4, M(0x9a6b4a), 0, .2, 0, g); sph(.3, M(0x6fb86a), 0, .62, 0, g); sph(.2, M(0x7cc574), .18, .5, .08, g); return g; }
[[-5.2, -1.2, 1.2], [-4.6, 1.7, .9], [4.6, 1.9, 1], [5.2, -1.4, 1.3], [1.2, -3.6, 1.1], [-.8, -4.4, 1.4], [6.5, -3.5, 1.2], [-7, -2.5, 1.5], [-1.9, 3.5, .7], [4.2, 3.5, .8]].forEach(a => tree(...a));
[[-12, -18, 5], [2, -22, 7], [14, -17, 5.5]].forEach(([x, z, r]) => { const h = sph(r, M(0x92c98a), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 5.6, -10], [3, 6.6, -12], [8, 5.2, -9]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// ---------- the data centre: open-front cutaway
const DC = grp();
box(3.3, .1, 2.0, M(0xd9dde6), 0, .05, -.25, DC, .03);
box(3.3, 1.55, .12, M(0xc7cfe0), 0, .87, -1.22, DC, .04);
box(3.34, .12, .2, M(0x6f7fa8), 0, 1.68, -1.22, DC, .04);
[-1.62, 1.62].forEach(x => box(.1, .5, 1.9, M(0xc7cfe0), x, .35, -.27, DC, .03));
const signTex = ctex(512, 96, (g, w, h) => { g.fillStyle = "#2e3a5c"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "900 56px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DATA CENTER", w / 2, h / 2 + 3); });
mesh(new THREE.PlaneGeometry(1.25, .23), BASIC(0xffffff, { map: signTex }), 0, 1.45, -1.155, DC, false);

// ---------- racks (the middle one has a face)
const faceTex = ctex(160, 120, (g, w, h, mood = "smile", sweat = 0) => {
  g.clearRect(0, 0, w, h); g.fillStyle = "#fff6e4"; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 26); g.fill();
  g.strokeStyle = g.fillStyle = "#1d1a1f"; g.lineWidth = 7; g.lineCap = "round";
  const eye = x => { if (mood === "dizzy") { g.beginPath(); g.moveTo(x - 11, 33); g.lineTo(x + 11, 55); g.moveTo(x + 11, 33); g.lineTo(x - 11, 55); g.stroke(); } else { g.beginPath(); g.arc(x, 44, mood === "worry" ? 13 : 11, 0, 7); g.fill(); } };
  eye(52); eye(108);
  g.beginPath(); if (mood === "smile") g.arc(80, 68, 24, .25, PI - .25); else if (mood === "o" || mood === "dizzy") g.arc(80, 86, 12, 0, 7); else g.arc(80, 102, 24, PI + .35, 2 * PI - .35); g.stroke();
  if (sweat) { g.fillStyle = "#4fb8ff"; [[24, 40], [138, 64]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 13, y + 4, x, y + 8); g.quadraticCurveTo(x - 13, y + 4, x, y - 18); g.fill(); }); }
});
const rackMat = new THREE.MeshToonMaterial({ color: 0x55607e, gradientMap: GM });
const heroMat = new THREE.MeshToonMaterial({ color: 0x55607e, gradientMap: GM });
const LEDS = [];
const RACKS = [-.85, 0, .85].map((x, i) => {
  const g = grp(x, .1, -.7, DC); const hero = i === 1;
  box(.56, 1.12, .44, hero ? heroMat : rackMat, 0, .56, 0, g, .05);
  for (let j = 0; j < (hero ? 3 : 7); j++) { const y = .14 + j * .135; box(.44, .09, .02, M(0x2e344a), 0, y, .225, g, 0, false);
    const l = box(.035, .035, .02, BASIC(0x6dff9a), .16, y, .24, g, 0, false); LEDS.push({ l, p: j * 1.7 + i * 2.3 }); }
  return g;
});
const FACE = mesh(new THREE.PlaneGeometry(.46, .345), BASIC(0xffffff, { map: faceTex, transparent: true }), 0, .79, .228, RACKS[1], false);
let faceState = "";
function setFace(mood, sweat) { const s = mood + sweat; if (s !== faceState) { redraw(faceTex, mood, sweat); faceState = s; } }
const CHIP = box(.2, .06, .2, M(0x3a4060), 0, 1.16, 0, RACKS[1], .02);
box(.11, .015, .11, BASIC(0xff8a3d), 0, .035, 0, CHIP, 0, false);

// ---------- puffs (heat, steam): pooled spheres rising in a loop
function puffs(n, color, opacity) { return Array.from({ length: n }, () => { const m = sph(.1, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }), 0, 0, 0, scene, false, 12); m.visible = false; return m; }); }
function rise(list, t, on, origin, spread, height, size, speed = .55) {
  list.forEach((m, i) => { const u = (t * speed + i / list.length) % 1; m.visible = on > .01; if (!m.visible) return;
    m.position.set(origin.x + (hash(i) - .5) * spread + Math.sin(u * 5 + i) * .08, origin.y + u * height, origin.z + (hash(i + 7) - .5) * spread * .6);
    m.scale.setScalar(Math.max(.001, size * (.5 + u) * Math.sin(u * PI) * on)); });
}
const HEAT = puffs(14, 0xff7a4a, .55), STEAM = puffs(20, 0xffffff, .92), STEAM2 = puffs(12, 0xffffff, .92), PSTEAM = puffs(16, 0xffffff, .92);

// ---------- big room fans on the side walls (fix 1)
function fan(r) { const g = new THREE.Group(); const ring = mesh(new THREE.TorusGeometry(r, r * .13, 8, 28), M(0x3f4766), 0, 0, 0, g); const rot = grp(0, 0, 0, g);
  for (let i = 0; i < 4; i++) { const b = grp(0, 0, 0, rot); b.rotation.z = i * PI / 2; const bl = box(r * .34, r * .78, .02, M(0x7fd3e6), 0, r * .46, 0, b, .01); bl.rotation.y = .35; }
  sph(r * .17, M(0x2e344a), 0, 0, 0, rot); g.userData.rot = rot; return g; }
const FANS = [-1, 1].map(s => { const g = grp(s * 1.38, .62, -.05); const f = fan(.34); f.rotation.y = -s * PI / 2.6; g.add(f); box(.1, .5, .1, M(0x6f7fa8), s * .06, -.34, -.05, g, .02); return { g, f }; });
const AIR = []; for (let i = 0; i < 18; i++) AIR.push(box(.22, .025, .025, BASIC(0x7fe4ff, { transparent: true, opacity: .8, depthWrite: false }), 0, 0, 0, scene, 0, false));

// ---------- power cord + pylons to the distant power plant
const curve = pts => new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, "catmullrom", .2);
const tube = (c, r, mat, parent = scene) => mesh(new THREE.TubeGeometry(c, 90, r, 10, false), mat, 0, 0, 0, parent, true);
const CORD = curve([[1.5, .5, -1.32], [1.85, .06, -1.55], [2.3, .06, -2.1], [2.6, 1.15, -2.7], [3.0, 1.0, -3.4], [3.3, 1.2, -4.1], [3.6, .7, -4.8]]);
tube(CORD, .03, M(0x2b2733));
[[2.6, -2.7, 1.15], [3.3, -4.1, 1.2]].forEach(([x, z, h]) => { cyl(.04, .07, h, M(0x8b90a0), x, h / 2, z); box(.42, .05, .05, M(0x8b90a0), x, h - .08, z, scene, .01); });
const SPARKS = Array.from({ length: 12 }, () => sph(.055, BASIC(0xffd84a), 0, 0, 0, scene, false, 8));

// ---------- power plant + river (far back right)
const PP = grp(3.9, 0, -5.4);
box(1.7, .75, .9, M(0xd8b6a0), -.2, .38, 0, PP, .04);
[-.7, -.3].forEach(x => { cyl(.11, .15, 1.5, M(0xe8e0d6), x, .75, -.2, PP); cyl(.125, .125, .14, M(0xff6b5a), x, 1.42, -.2, PP); });
const lathe = prof => new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 28);
mesh(lathe([[.5, 0], [.34, .55], [.31, .85], [.38, 1.25]]), M(0xe9ecf2, { side: THREE.DoubleSide }), 1.15, 0, .1, PP);
const boltTex = ctex(96, 96, (g) => { g.clearRect(0, 0, 96, 96); g.fillStyle = "#ffd84a"; g.strokeStyle = "#1d1a1f"; g.lineWidth = 6; g.beginPath(); [[56, 4], [18, 54], [44, 54], [36, 92], [80, 38], [52, 38]].forEach((p, i) => g[i ? "lineTo" : "moveTo"](...p)); g.closePath(); g.fill(); g.stroke(); });
mesh(new THREE.PlaneGeometry(.45, .45), BASIC(0xffffff, { map: boltTex, transparent: true }), -.2, .42, .47, PP, false);
flat(5.5, .75, 0x5fc0ee, 4.6, .012, -4.35);
const PWATER = curve([[5.3, .1, -4.35], [5.2, .2, -4.85], [5.05, .25, -5.3]]);
tube(PWATER, .06, M(0x3aa6e0));

// ---------- cooling tower (fix 2)
const CT = grp(2.7, 0, -.55);
mesh(lathe([[.62, .12], [.43, .7], [.39, 1.1], [.49, 1.65]]), M(0xeef1f7, { side: THREE.DoubleSide }), 0, 0, 0, CT);
mesh(new THREE.TorusGeometry(.49, .04, 8, 30), M(0x5b9bd5), 0, 1.65, 0, CT).rotation.x = PI / 2;
const basinMat = new THREE.MeshToonMaterial({ color: 0x55c3f2, gradientMap: GM });
cyl(.8, .8, .14, M(0xb9c0d0), 0, .07, 0, CT, true, 30);
cyl(.72, .72, .03, basinMat, 0, .15, 0, CT, false, 30);
const CRUST = grp(0, .17, 0, CT);
for (let i = 0; i < 26; i++) { const a = hash(i) * 6.28, r = .5 + hash(i + 40) * .2; const c = mesh(new THREE.OctahedronGeometry(.05 + hash(i + 3) * .04), M(0xf3e6c4), Math.cos(a) * r, .02, Math.sin(a) * r * 1, CRUST); c.rotation.set(i, i * 2, 0); }
const dropTex = ctex(96, 96, (g) => { g.clearRect(0, 0, 96, 96); g.fillStyle = "#2f9fe8"; g.beginPath(); g.moveTo(48, 6); g.quadraticCurveTo(92, 66, 48, 90); g.quadraticCurveTo(4, 66, 48, 6); g.fill(); });
mesh(new THREE.PlaneGeometry(.26, .26), BASIC(0xffffff, { map: dropTex, transparent: true }), 0, .62, .52, CT, false);
const HOTPIPE = curve([[1.55, .35, -.7], [1.8, .35, -.62], [2.05, .3, -.55]]);
const hotPipe = tube(HOTPIPE, .06, M(0xff8a5c));

// ---------- sewer drain (blowdown)
const SEWER = grp();
const SEWC = curve([[2.9, .13, .15], [3.05, .08, .55], [3.1, .07, .95]]);
tube(SEWC, .065, M(0x9a7b55), SEWER);
cyl(.24, .24, .04, M(0x4a4450), 3.1, .025, 1.0, SEWER);
[-.1, 0, .1].forEach(x => box(.04, .02, .34, M(0x1d1a1f), 3.1 + x, .05, 1.0, SEWER, 0, false));

// ---------- town water tower (public supply)
const WT = grp(-2.9, 0, -2.3);
[[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].forEach(([x, z]) => cyl(.04, .05, 1.3, M(0x8b90a0), x, .65, z, WT));
cyl(.55, .55, .75, M(0x6ecbf0), 0, 1.65, 0, WT, true, 28);
mesh(new THREE.ConeGeometry(.62, .3, 28), M(0x3f86b8), 0, 2.17, 0, WT);
const wtTex = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "900 62px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TOWN", w / 2, h / 2); });
mesh(new THREE.PlaneGeometry(.7, .35), BASIC(0xffffff, { map: wtTex, transparent: true }), 0, 1.65, .565, WT, false);

// ---------- supply pipes (revealed at "until you check")
const PIPE_MAIN = curve([[-2.9, 1.25, -2.3], [-2.9, .12, -2.0], [-2.2, .1, -.6], [-1.9, .1, .75]]);
const PIPE_DC = curve([[-1.9, .1, .75], [0, .1, 1.0], [1.7, .1, .7], [2.15, .14, -.1]]);
const PIPE_HOME = curve([[-1.9, .1, .75], [-2.5, .1, .6], [-3.05, .12, -.1], [-3.3, .55, -.12]]);
[PIPE_MAIN, PIPE_DC, PIPE_HOME].forEach(c => tube(c, .065, M(0x3f86b8)));
const drops = (n, color) => Array.from({ length: n }, () => sph(.085, BASIC(color), 0, 0, 0, scene, false, 10));
const D_MAIN = drops(8, 0x9ae4ff), D_DC = drops(10, 0x9ae4ff), D_HOME = drops(5, 0x9ae4ff), D_SEW = drops(4, 0x8a6a3c), D_HOT = drops(3, 0xffc0a0);
function flow(list, c, t, on, speed = .35) { list.forEach((m, i) => { m.visible = on; if (on) m.position.copy(c.getPointAt((t * speed + i / list.length) % 1)).add(V(0, .05, 0)); }); }

// ---------- kitchen house with a tap
const KH = grp(-3.3, 0, -.05);
box(1.15, .08, .8, M(0xe9d6b8), 0, .04, 0, KH, .02);
box(1.15, 1.15, .08, M(0xffe3b0), 0, .62, -.38, KH, .02);
[-.56, .56].forEach(x => box(.07, 1.15, .7, M(0xffd99a), x, .62, -.04, KH, .02));
const roofL = box(.82, .09, .86, M(0xe8705a), -.32, 1.42, -.04, KH, .02), roofR = box(.82, .09, .86, M(0xe8705a), .32, 1.42, -.04, KH, .02); roofL.rotation.z = .48; roofR.rotation.z = -.48;
box(.6, .42, .36, M(0x8fc7b4), 0, .29, -.14, KH, .03);
box(.34, .04, .24, M(0xf4f6fa), 0, .52, -.13, KH, .01);
cyl(.025, .025, .26, M(0xc3c9d6), 0, .65, -.25, KH); box(.04, .035, .18, M(0xc3c9d6), 0, .77, -.17, KH, .01); cyl(.02, .02, .05, M(0xc3c9d6), 0, .735, -.09, KH);
const TAPDROP = sph(.028, BASIC(0x3fb4ff), 0, .7, -.09, KH, false, 10);

// ---------- people
function person(x, z, shirt, ry = 0) { const g = grp(x, 0, z); g.rotation.y = ry;
  [-.07, .07].forEach(a => cyl(.045, .045, .3, M(0x45506e), a, .15, 0, g));
  mesh(new THREE.CapsuleGeometry(.13, .2, 4, 12), M(shirt), 0, .48, 0, g);
  const head = grp(0, .82, 0, g); sph(.14, M(0xf2c29a), 0, 0, 0, head); const hair = sph(.148, M(0x4a3428), 0, .035, -.025, head); hair.scale.set(1, .85, .95);
  [-.048, .048].forEach(a => sph(.017, BASIC(0x1d1a1f), a, 0, .138, head, false, 8));
  const mouth = mesh(new THREE.TorusGeometry(.033, .008, 6, 12, PI), BASIC(0x1d1a1f), 0, -.052, .132, head, false);
  const arms = [-1, 1].map(s => { const sh = grp(s * .16, .6, 0, g); cyl(.032, .032, .26, M(shirt), 0, -.12, 0, sh); sph(.042, M(0xf2c29a), 0, -.26, 0, sh); sh.rotation.z = s * .12; return sh; });
  return { g, head, mouth, arms }; }
const COOK = person(-2.93, .12, 0xff9f68, -.25);
const P1 = person(-2.15, 1.55, 0x7aa8ff, .25), P2 = person(-1.55, 1.7, 0xb98cff, -.15);
const PROT = grp();
const placard = ctex(384, 240, (g, w, h) => { g.fillStyle = "#fffdf4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#1d1a1f"; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = "#e23b3b"; g.textAlign = "center"; g.font = "900 62px Arial"; g.fillText("NO DRINKING", w / 2, 82); g.fillText("WATER FOR", w / 2, 148); g.fillText("COOLING", w / 2, 214); });
const SIGN = grp(-1.85, 0, 1.62, PROT);
cyl(.02, .02, .9, M(0x9a6b4a), 0, .65, -.03, SIGN); box(.8, .5, .03, M(0xfffdf4), 0, 1.22, -.03, SIGN, .01);
mesh(new THREE.PlaneGeometry(.77, .48), BASIC(0xffffff, { map: placard }), 0, 1.22, 0, SIGN, false);

// ---------- water reuse plant
const RU = grp(2.35, 0, 1.45);
cyl(.3, .3, .5, M(0xb98a62), -.36, .27, 0, RU); cyl(.3, .3, .5, M(0x7fd8c0), .36, .27, 0, RU);
cyl(.31, .31, .06, M(0x8a6a48), -.36, .54, 0, RU); cyl(.31, .31, .06, M(0x3fae94), .36, .54, 0, RU);
tube(curve([[-.36, .55, 0], [0, .82, 0], [.36, .55, 0]]), .045, M(0xc3c9d6), RU);
const RIN = curve([[1.0, .09, 2.2], [1.6, .09, 1.9], [1.99, .2, 1.5]]), ROUT = curve([[2.72, .2, 1.45], [3.45, .12, .7], [3.35, .14, -.35]]);
const RPIPES = grp(); tube(RIN, .055, M(0x9a7b55), RPIPES); tube(ROUT, .055, M(0x3fae94), RPIPES);
const D_RIN = drops(4, 0x8a6a3c), D_ROUT = drops(6, 0x8fffe0);

// ---------- closed loop pipes around the racks
const LOOP = grp();
const LC = new THREE.CatmullRomCurve3([[-1.22, 1.34, -.45], [0, 1.34, -.42], [1.22, 1.34, -.45], [1.27, .22, -.45], [0, .2, -.4], [-1.27, .22, -.45]].map(p => V(...p)), true, "catmullrom", .15);
tube(LC, .05, M(0x4f7fd0), LOOP);
const D_LOOP = drops(16, 0x8ffcff); D_LOOP.forEach(m => m.scale.setScalar(.68));

// ---------- dry coolers: giant fans on top of the back wall
const DRY = grp(0, 1.72, -1.22);
const DFANS = [-.95, 0, .95].map(x => { box(.86, .22, .7, M(0x8894b8), x, .13, 0, DRY, .03); const f = fan(.3); f.rotation.x = -PI / 2; f.position.set(x, .3, 0); DRY.add(f); return f; });

// ---------- 2,600 homes: a field of tiny houses
const HOMES = [];
for (let i = 0; i < 90; i++) { const c = i % 10, r = Math.floor(i / 10); const g = grp(-8.6 + c * .62 + (r % 2) * .2, 0, -4.0 - r * .72);
  box(.3, .24, .3, M([0xffe3b0, 0xf6c3c3, 0xcfe3ff, 0xe4d4ff][i % 4]), 0, .12, 0, g, 0, false);
  const roof = mesh(new THREE.ConeGeometry(.26, .2, 4), M(0xe8705a), 0, .34, 0, g, false); roof.rotation.y = PI / 4; HOMES.push({ g, d: (c + r) * .09 }); }

// ---------- sun (hot weather)
const SUN = grp(-3.4, 4.4, -7);
sph(.55, BASIC(0xffc53d), 0, 0, 0, SUN);
for (let i = 0; i < 10; i++) { const a = grp(0, 0, 0, SUN); a.rotation.z = i * PI / 5; box(.1, .35, .05, BASIC(0xffa62b), 0, .9, 0, a, 0, false); }

addOutlines();

// ---------- timeline
function updateWorld(t) {
  const hot = Math.max(bump(t, E.summer, E.wrong + .6, .8), bump(t, E.hot - .8, E.pushback + .2, .8), bump(t, E.yearlater, E.sealed + 1.5, .8));
  const nf = bump(t, E.yearlater - .1, E.yearlater + 1.2, .4) * (.5 - .5 * Math.cos(seg(t, E.yearlater - .1, E.yearlater + 1.2) * PI * 4));
  const sky = SKY.clone().lerp(HOT, hot * .8).lerp(NIGHT, nf); scene.fog.color.copy(sky); renderer.setClearColor(sky);
  hemi.intensity = 1.55 - nf * .7; key.intensity = 1.5 - nf * .8;
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);
  pop(SUN, t, E.hot - .7, E.pushback + .3); SUN.rotation.z = t * .25;

  // heat on the racks and the hero face
  const cook = t < E.fans + 1.2 ? sm(E.cooking - .3, E.cooking + .6, t) * (1 - sm(E.fans + .4, E.fans + 1.2, t)) : 0;
  const re = bump(t, E.heatstill - .2, E.usetower + .2, .5) + bump(t, E.yearlater + .2, E.roundround, .5) + bump(t, E.chipwarm - .2, E.end + 1, .4) * .6;
  const h = clamp(Math.max(cook, re));
  heroMat.color.setHex(0x55607e).lerp(new THREE.Color(0xff6a4a), h); rackMat.color.setHex(0x55607e).lerp(new THREE.Color(0xd9705c), h * .8);
  rise(HEAT, t, h, V(0, 1.3, -.65), 1.7, 1.0, .9, .7);
  let mood = "smile", sweat = 0;
  if (h > .3) { mood = "worry"; sweat = 1; }
  if (t > E.stops && t < E.fans + .5) mood = "dizzy";
  if ((t > E.until && t < E.pipeend) || (t > E.wrong && t < E.minerals) || (t > E.another && t < E.heatstill)) mood = "o";
  if (t > E.neverrid && t < E.plug2) mood = "worry";
  setFace(mood, sweat);
  RACKS[1].position.x = h > .3 ? (hash(Math.floor(t * 30)) - .5) * .022 * h : 0;
  RACKS[1].scale.y = 1 + Math.sin(t * 2.2) * .008;
  CHIP.scale.setScalar(1 + bump(t, E.chips - .1, E.chips + 1.6, .2) * .5 + bump(t, E.chipwarm - .1, E.end + 1, .2) * .4);
  LEDS.forEach(o => o.l.material.color.setHex(h > .5 ? (Math.sin(t * 12 + o.p) > 0 ? 0xff5a4a : 0x7a2a2a) : (Math.sin(t * 5 + o.p) > -.3 ? 0x6dff9a : 0x2a6a44)));

  // room fans and cold air
  FANS.forEach(({ g, f }) => { pop(g, t, E.fans - .1, E.sealed - .3); f.userData.rot.rotation.z = t * 13; });
  const air = t > E.fans + .2 && t < E.sealed - .3;
  AIR.forEach((m, i) => { m.visible = air; const s = i % 2 ? 1 : -1, u = (t * .9 + i / AIR.length) % 1; m.position.set(s * (1.28 - u * 1.0), .35 + hash(i) * .65, -.1 - u * .35 + hash(i + 2) * .3); m.scale.x = Math.sin(u * PI) + .1; });

  // power: sparks travel plant -> building, much faster once "extra electricity"
  const big = t > E.mountain - .2 && t < E.cheaper + .3, follow = t > E.cord - .2;
  SPARKS.forEach((m, i) => { m.visible = big || follow || t > E.neverrid; const u = 1 - ((t * (follow ? .28 : .5) + i / SPARKS.length) % 1); m.position.copy(CORD.getPointAt(u)).add(V(0, .03, 0)); m.scale.setScalar(follow || big ? 1.25 : .7); });
  rise(PSTEAM, t, 1, V(5.05, 1.3, -5.3), .3, 1.3, 1.5, .35);

  // cooling tower, steam, minerals, sewer
  pop(CT, t, E.evaporate - .5); pop(hotPipe, t, E.evaporate - .2);
  const towerOn = sm(E.evaporate, E.evaporate + .6, t) * (1 - sm(E.sealed + .5, E.sealed + 1.5, t)) + bump(t, E.usetower - .1, E.dryfans + .3, .4) + sm(E.plug2, E.plug2 + 1, t);
  rise(STEAM, t, clamp(towerOn), V(2.7, 1.7, -.55), .55, 1.6, 1.6, .4);
  rise(STEAM2, t, clamp(bump(t, E.floats - .2, E.firstsummer, .5)), V(2.7, 2.9, -.55), .7, 1.8, 1.3, .5);
  const crust = sm(E.minerals - .2, E.crustier + .8, t) * (1 - sm(E.fresh, E.fresh + .8, t));
  CRUST.visible = crust > .02; CRUST.scale.set(1, Math.max(.001, crust * 1.6), 1);
  basinMat.color.setHex(0x55c3f2).lerp(new THREE.Color(0xa9844f), crust);
  pop(SEWER, t, E.flush - .2);
  flow(D_SEW, SEWC, t, t > E.flush && t < E.nowbuilding + 4, .7);
  flow(D_HOT, HOTPIPE, t, towerOn > .2 && t < E.sealed, .8);

  // supply pipes: always laid, water visibly moving from the reveal on
  const rev = t > E.until - .1, reuseOn = t > E.reusename;
  flow(D_MAIN, PIPE_MAIN, t, rev, .42); flow(D_DC, PIPE_DC, t, rev && t < E.pushback + 2.6, .32); flow(D_HOME, PIPE_HOME, t, rev, .5);
  TAPDROP.visible = t > E.tap - .4; TAPDROP.position.y = .7 - ((t * 1.4) % 1) * .15;
  COOK.mouth.rotation.z = PI; COOK.head.rotation.x = .12; COOK.arms[0].rotation.x = -.7; COOK.head.rotation.y = Math.sin(t * .8) * .15;

  // homes wave
  HOMES.forEach(o => pop(o.g, t, E.homes - .5 + o.d));

  // protest
  [P1, P2].forEach((p, i) => { pop(p.g, t, E.pushback - .1 + i * .15, E.yearlater); p.g.position.y = Math.abs(Math.sin(t * 6 + i * 2)) * .06 * bump(t, E.pushback, E.looking, .3); p.arms[i].rotation.x = -2.4 + Math.sin(t * 7) * .2; p.mouth.rotation.z = PI * 0; });
  pop(SIGN, t, E.arizona - .1, E.yearlater);

  // reuse plant
  pop(RU, t, E.looking + .6); pop(RPIPES, t, E.clean - .2);
  flow(D_RIN, RIN, t, t > E.clean, .5); flow(D_ROUT, ROUT, t, t > E.reusename - .4 && t < E.dryfans, .45);

  // closed loop, dry coolers
  pop(LOOP, t, E.sealed - .1);
  flow(D_LOOP, LC, t, t > E.roundround - .4, t > E.heatstill ? .22 : .3);
  pop(DRY, t, E.dryfans - .2); DFANS.forEach(f => f.userData.rot.rotation.z = t * 15);
}

// ---------- camera (one continuous move)
const orbit = (c, l, at, r = .35) => t => V(c[0] + Math.sin((t - at) * .7) * r, c[1], c[2]);
const KF = [
  { t: 0, p: t => vl(V(3.5, 6.5, 12), V(1.0, 2.1, 5.0), eOut(seg(t, 0, 2.4))), l: t => vl(V(0, .5, -1.5), V(0, .85, -.6), eOut(seg(t, 0, 2.4))), f: 42, g: .01 },
  { t: E.cooking - .2, p: V(.45, 1.35, 3.1), l: V(0, .6, -.65), f: 31, g: .9 },
  { t: E.chips - .2, p: V(-.7, 2.3, 3.4), l: V(0, .75, -.65), f: 30, g: .9 },
  { t: E.fans - .3, p: V(.4, 2.2, 5.6), l: V(0, .8, -.5), f: 40, g: 1.0 },
  { t: E.coldair - .1, p: V(-1.1, 1.6, 4.0), l: V(.75, .5, -.1), f: 36, g: 1.0 },
  { t: E.mountain - .2, p: V(.3, 2.0, 3.4), l: V(1.9, .5, -1.6), f: 38, g: .9 },
  { t: E.cheaper - .5, p: V(.7, 2.6, 6.4), l: V(1.7, .9, -.5), f: 40, g: 1.0 },
  { t: E.evaporate - .2, p: V(1.7, 2.3, 3.9), l: V(2.7, 1.3, -.55), f: 34, g: 1.0 },
  { t: E.towername - .2, p: orbit([2.5, 2.1, 4.6], 0, E.towername), l: V(2.6, 1.15, -.55), f: 38, g: 1.0 },
  { t: E.floats - .3, p: V(2.0, 1.6, 4.6), l: V(2.7, 2.5, -.55), f: 46, g: 1.0 },
  { t: E.comesback - .1, p: V(.2, 3.4, 4.6), l: V(-2.4, 1.3, -2.2), f: 40, g: 1.1 },
  { t: E.firstsummer - .1, p: V(2.0, 3.2, 4.4), l: V(2.6, .5, -.45), f: 38, g: 1.1 },
  { t: E.minerals - .3, p: V(3.4, 2.5, 3.6), l: V(2.7, .15, -.1), f: 32, g: .9 },
  { t: E.flush - .3, p: V(3.6, 2.6, 4.2), l: V(2.75, .15, .5), f: 34, g: 1.0 },
  { t: E.nowbuilding - .2, p: t => V(1.9 - (t - E.nowbuilding) * .18, 3.4, 9.2), l: V(1.0, .7, -.8), f: 44, g: 1.2 },
  { t: E.until - .2, p: V(-.6, 3.6, 5.4), l: V(-1.2, .1, .1), f: 40, g: 1.0 },
  { t: E.public - .4, p: V(-1.6, 3.0, 5.6), l: V(-2.6, .7, -.9), f: 40, g: 1.0 },
  { t: E.tap - .4, p: V(-3.2, 1.5, 3.3), l: V(-3.2, .8, -.1), f: 31, g: .9 },
  { t: E.onebig - .1, p: V(1.4, 3.8, 8.0), l: V(0, .8, -.8), f: 40, g: 1.2 },
  { t: E.homes - .6, p: t => V(-2.0, 5.4 + (t - E.homes) * .1, 4.0), l: V(-5.2, .0, -6.4), f: 44, g: 1.3 },
  { t: E.hot - .8, p: V(-1.2, 2.6, 8.5), l: V(-1.6, 2.1, -3), f: 46, g: 1.1 },
  { t: E.pushback - .2, p: V(-1.2, 1.7, 5.2), l: V(-1.9, .7, 1.4), f: 34, g: 1.0 },
  { t: E.nodrink - .3, p: V(-1.7, 1.6, 5.6), l: V(-1.85, .85, 1.6), f: 30, g: .7 },
  { t: E.looking - .2, p: V(1.0, 2.8, 6.0), l: V(2.0, .3, 1.2), f: 36, g: 1.0 },
  { t: E.clean - .2, p: V(1.5, 2.1, 5.0), l: V(2.35, .4, 1.5), f: 33, g: .9 },
  { t: E.reusename - .2, p: orbit([2.9, 1.8, 5.0], 0, E.reusename), l: V(2.6, .4, 1.0), f: 36, g: .9 },
  { t: E.yearlater - .1, p: V(.3, 2.0, 4.2), l: V(0, .85, -.65), f: 36, g: 1.2 },
  { t: E.sealed - .2, p: V(-1.5, 1.6, 3.2), l: V(.1, .8, -.6), f: 36, g: 1.0 },
  { t: E.roundround - .2, p: orbit([-1.5, 2.0, 4.4], 0, E.roundround, .5), l: V(0, .75, -.55), f: 38, g: 1.0 },
  { t: E.solved - .2, p: V(.9, 2.7, 6.0), l: V(0, .9, -.6), f: 36, g: .8 },
  { t: E.heatstill - .2, p: V(.45, 1.3, 2.4), l: V(0, .88, -.65), f: 31, g: .8 },
  { t: E.usetower - .2, p: V(.9, 2.5, 5.6), l: V(2.1, 1.4, -.6), f: 40, g: .9 },
  { t: E.dryfans - .3, p: V(1.0, 4.1, 4.2), l: V(0, 1.8, -1.2), f: 38, g: 1.0 },
  { t: E.didit - .5, p: V(-.3, 3.0, 7.4), l: V(0, 1.1, -.8), f: 40, g: 1.0 },
  { t: E.oneday - .1, p: t => vl(V(1.4, 3.6, 2.2), V(3.0, 3.6, -.6), ease(seg(t, E.cord, E.extra + 1.4))), l: t => vl(V(1.9, .3, -1.7), V(3.7, .8, -5.0), ease(seg(t, E.cord, E.extra + 1.4))), f: 40, g: 1.2 },
  { t: E.boil - .4, p: t => V(3.0 + Math.sin((t - E.boil) * .4) * .4, 2.5, -1.2), l: V(4.2, 1.0, -5.3), f: 40, g: 1.0 },
  { t: E.estimate - .2, p: t => vl(V(-.8, 4.8, 7.4), V(1.4, 5.8, 5.6), ease(seg(t, E.estimate, E.sixty))), l: V(2.0, .5, -3.0), f: 46, g: 1.3 },
  { t: E.sixty - .4, p: V(1.6, 3.6, .2), l: V(4.1, .9, -5.0), f: 40, g: 1.0 },
  { t: E.neverrid - .2, p: V(1.4, 5.0, 8.2), l: V(.9, .4, -2.0), f: 44, g: 1.3 },
  { t: E.plug2 - .2, p: t => vl(V(.6, 4.0, 8.0), V(1.0, 8.5, 13.5), ease(seg(t, E.plug2, E.allbecause))), l: V(.2, .2, -2.0), f: 46, g: 1.2 },
  { t: E.allbecause - .2, p: V(.55, 1.8, 4.0), l: V(0, .75, -.65), f: 30, g: 1.5 },
];
const ev = x => t => typeof x === "function" ? x(t) : (x.clone ? x.clone() : x);
function camK(i, t) { const k = KF[i], raw = { p: ev(k.p)(t), l: ev(k.l)(t), f: ev(k.f)(t) };
  if (i === 0 || t - k.t >= k.g) return raw; const b = sm(0, 1, (t - k.t) / k.g), q = camK(i - 1, t);
  return { p: q.p.lerp(raw.p, b), l: q.l.lerp(raw.l, b), f: lerp(q.f, raw.f, b) }; }
function camAt(t) { let i = 0; while (i < KF.length - 1 && KF[i + 1].t <= t) i++; return camK(i, t); }

// ---------- overlays
const ovl = document.getElementById("ovl"), OVS = [];
function O(html, a, b, pos, o = {}) { const d = document.createElement("div"); d.className = "ov"; d.innerHTML = html; ovl.insertBefore(d, document.getElementById("flash")); OVS.push({ d, a, b, pos, o }); return d; }
const _v = new THREE.Vector3();
function A(x, y, z, dy = 0, dx = 0) { return () => { _v.set(x, y, z).project(camera); return [clamp((_v.x + 1) / 2 * 1080 + dx, 300, 780), clamp((1 - _v.y) / 2 * 1920 + dy, 330, 940)]; }; }
const FX = (x, y) => () => [x, y];
const lab = (txt, cls = "") => `<div class="lab ${cls}">${txt}</div>`;
const mx = (txt, cls = "") => `<div class="r2"><div class="mk x">\u2715</div>${lab(txt, cls)}</div>`;
const mk = (txt, cls = "") => `<div class="r2"><div class="mk ok">\u2713</div>${lab(txt, cls)}</div>`;
const tag = txt => `<div class="pill tag">${txt}</div>`;
const name = (top, txt) => `<div class="lab big"><small>${top}</small>${txt}</div>`;
const stamp = txt => `<div class="stamp">${txt}</div>`;
const badge = (b, s) => `<div class="badge"><b>${b}</b><span>${s}</span></div>`;
const TOP = FX(540, 395);

O(mk("DATA CENTER!", "green"), E.datacenter - .2, E.cooking - .2, TOP);
O(mx("COOKING", "red"), E.cooking, E.chips - .1, TOP);
O(tag("CHIPS MAKE HEAT"), E.chips, E.stops - .1, TOP);
O(mx("TOO HOT = STOPS", "red"), E.stops, E.fans - .1, TOP);
O(mk("BIG FANS"), E.fans + .2, E.coldair - .1, TOP);
O(badge("\u26A1\u26A1\u26A1", "A MOUNTAIN OF ELECTRICITY"), E.mountain, E.cheaper - .3, TOP);
O(tag("SOMETHING CHEAPER\u2026"), E.cheaper - .2, E.evaporate - .1, TOP);
O(lab("WATER EVAPORATES", "cyan"), E.evaporate, E.sweat - .1, TOP);
O(lab("LIKE SWEAT", "blue"), E.sweat, E.towername - .1, TOP);
O(name("THAT'S THE", "COOLING TOWER"), E.towername + .1, E.floats - .6, TOP);
O(lab("IT FLOATS OFF", "blue"), E.floats - .5, E.comesback - .1, TOP);
O(mx("NEVER COMES BACK", "red"), E.comesback, E.firstsummer - .1, TOP);
O(tag("\u23E9 FIRST SUMMER"), E.firstsummer, E.reusing - .1, TOP);
O(lab("JUST REUSE IT?", "yel"), E.reusing, E.wrong - .05, TOP);
O(stamp("WRONG"), E.wrong, E.minerals - .4, FX(540, 620), { slam: 1, rot: -7 });
O(mx("MINERALS STAY BEHIND", "red wide"), E.minerals, E.crustier - .1, TOP);
O(lab("CRUSTIER\u2026 AND CRUSTIER", "yel wide"), E.crustier, E.flush - .1, TOP);
O(lab("FLUSH \u2192 SEWER", "yel"), E.flush, E.fresh - .1, TOP);
O(lab("+ FRESH WATER", "cyan"), E.fresh, E.nowbuilding - .1, TOP);
O(mk("STAYS COOL", "green"), E.nowbuilding + .5, E.allday - .1, TOP);
O(tag("\u{1F31E} DAY + NIGHT \u{1F319}"), E.allday, E.everything - .1, TOP);
O(`<div class="card"><h4>IT HAS EVERYTHING</h4><div class="row on"><span class="tk">\u2713</span>servers</div><div class="row on"><span class="tk">\u2713</span>fans</div><div class="row on"><span class="tk">\u2713</span>cooling tower</div></div>`, E.everything, E.until - .1, FX(540, 450));
O(lab("UNTIL\u2026", "yel"), E.until, E.wherefrom - .1, TOP);
O(lab("WHERE IS THE WATER FROM?", "cyan wide"), E.wherefrom, E.public - .2, TOP);
O(mx("THE PUBLIC SYSTEM", "red"), E.public, E.tap - .2, TOP);
O(lab("YOUR KITCHEN TAP", "red wide"), E.tap - .1, E.megawatts - .2, TOP);
O(badge("100 MW", "ONE BIG DATA CENTER"), E.megawatts, E.homes - .5, TOP);
O(badge("\u2248 2,600 HOMES", "WATER PER DAY \u00B7 IEA ESTIMATE, DIRECT USE"), E.homes, E.hot - .6, TOP);
O(lab("MORE ON HOT DAYS", "yel"), E.hot - .5, E.pushback - .1, FX(620, 620));
O(tag("THE TOWN PUSHES BACK"), E.pushback, E.arizona - .1, TOP);
O(lab("MARANA, ARIZONA", "yel"), E.arizona, E.looking - .2, TOP);
O(lab("WATER NOBODY DRINKS?", "cyan wide"), E.looking + .2, E.clean - .1, TOP);
O(lab("CLEAN USED WATER", "cyan wide"), E.clean, E.reusename - .1, TOP);
O(name("THAT'S", "WATER REUSE"), E.reusename, E.yearlater - .1, TOP);
O(tag("\u23E9 A YEAR LATER"), E.yearlater, E.hotter - .1, TOP);
O(lab("EVEN HOTTER", "red"), E.hotter, E.sealed - .1, TOP);
O(lab("SEALED PIPES", "cyan"), E.sealed, E.roundround - .1, TOP);
O(lab("ROUND AND ROUND", "blue wide"), E.roundround, E.loopname - .1, TOP);
O(name("THAT'S THE", "CLOSED LOOP"), E.loopname - .1, E.solved - .1, TOP);
O(mk("PROBLEM SOLVED?", "green"), E.solved, E.another - .05, TOP);
O(stamp("MISTAKE"), E.another, E.heatstill - .1, FX(540, 440), { slam: 1, rot: 7 });
O(tag("\u274C HEAT STILL INSIDE"), E.heatstill, E.usetower - .1, TOP);
O(mx("TOWER = EVAPORATING", "red wide"), E.usetower, E.dryfans - .1, TOP);
O(lab("GIANT FANS", "cyan"), E.dryfans, E.nocooling - .1, TOP);
O(mk("NO COOLING WATER"), E.nocooling, E.oneday - .3, TOP);
O(tag("\u23E9 ONE DAY"), E.oneday, E.cord - .1, TOP);
O(lab("FOLLOW THE CORD \u26A1", "yel wide"), E.cord, E.extra - .1, TOP);
O(lab("EXTRA ELECTRICITY", "yel wide"), E.extra, E.boil - .2, TOP);
O(lab("BOIL WATER \u2668", "red"), E.boil, E.morewater - .1, TOP);
O(lab("+ WATER TO COOL", "cyan"), E.morewater, E.estimate - .2, TOP);
O(tag("ONE AGENCY'S ESTIMATE"), E.estimate, E.sixty - .5, TOP);
O(badge("\u2248 60%", "AT THE POWER PLANT \u00B7 IEA ESTIMATE"), E.sixty - .4, E.neverrid - .1, TOP);
O(lab("YOU MOVED THE WATER", "yel wide"), E.moved - .1, E.plug2 + .7, TOP);
O(`<div class="card"><h4>NOT JUST A DATA CENTER</h4><div class="row" data-t="${E.end_tower}"><span class="tk">\u2713</span>a cooling tower</div><div class="row" data-t="${E.end_sewer}"><span class="tk">\u2713</span>a sewer pipe</div><div class="row" data-t="${E.end_plant}"><span class="tk">\u2713</span>a power plant</div><div class="row" data-t="${E.end_town}"><span class="tk">\u2713</span>a town watching its tap</div></div>`, E.end_tower - .4, E.allbecause + .2, FX(540, 500));
O(lab("ONE WARM CHIP \u{1F975}", "red wide"), E.chipwarm - .2, E.end + 1, TOP);

function updateOverlays(t) {
  for (const it of OVS) {
    if (t < it.a - .01 || t > it.b + .25) { if (it.on) { it.d.style.opacity = 0; it.on = false; } continue; }
    const i = clamp((t - it.a) / .26), o = clamp((t - it.b) / .2);
    let s = it.o.slam ? lerp(2.3, 1, eIn(i)) : backOut(i); s *= 1 - o * .15;
    it.d.querySelectorAll("[data-t]").forEach(r => r.classList.toggle("on", t >= +r.dataset.t));
    const op = Math.min(1, i * 4) * (1 - o); const [x, y] = it.pos();
    it.d.style.opacity = op; it.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${it.o.rot || 0}deg)`; it.on = true;
  }
}
const grain = document.getElementById("grain"), flash = document.getElementById("flash");
const FLASHES = [[E.wrong, .35], [E.until, .3], [E.another, .4]];
host.render = (t) => {
  if ((host.__n = (host.__n || 0) + 1) <= 3) for (const tx of TEX) tx.needsUpdate = true;
  updateWorld(t);
  const c = camAt(t); const drift = V(Math.sin(t * .37) * .015, Math.sin(t * .29 + 1) * .012, 0);
  camera.position.copy(c.p).add(drift); camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l);
  scene.updateMatrixWorld(true);
  renderer.render(scene, camera);
  updateOverlays(t);
  let fl = 0; FLASHES.forEach(f => { if (t >= f[0] && t < f[0] + .4) fl = Math.max(fl, f[1] * (1 - (t - f[0]) / .4)); }); flash.style.opacity = fl;
  grain.style.transform = `translate(${Math.floor(hash(Math.floor(t * 12)) * 40) - 20}px,${Math.floor(hash(Math.floor(t * 12) + 3) * 40) - 20}px)`;
};
host.render(0); host.ready();
</script>
</body>
</html>
