// ================= THE PRICE OF ONE AI CHIP: one workshop world =================
const SKY = new THREE.Color(0xcfe9f4), DUSK = new THREE.Color(0xf6dcc0);
scene.fog = new THREE.Fog(SKY.getHex(), 22, 55);
const hemi = new THREE.HemisphereLight(0xffffff, 0x9a90a8, 1.3); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff6e6, 1.25); key.position.set(-3, 7, 5); scene.add(key);

const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, ol = true, s = 18) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, parent, ol);
const flat = (w, d, color, x, y, z, parent = scene) => { const m = mesh(new THREE.PlaneGeometry(w, d), M(color), x, y, z, parent, false); m.rotation.x = -PI / 2; return m; };
const pop = (g, t, at, out) => { let s = backOut(seg(t, at, at + .4)); if (out !== undefined) s *= 1 - sm(out, out + .3, t); g.visible = s > .001; g.scale.setScalar(Math.max(s, .001)); };
const curve = pts => new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, "catmullrom", .2);
const tube = (c, r, mat, parent = scene) => mesh(new THREE.TubeGeometry(c, 60, r, 8, false), mat, 0, 0, 0, parent, true);
function textPlane(txt, w, h, x, y, z, parent = scene, bg = "#2e3a5c", fg = "#ffffff", px = 64) {
  const tex = ctex(512, Math.round(512 * h / w), (g, cw, ch) => { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, cw, ch, 24); g.fill(); g.fillStyle = fg; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, cw / 2, ch / 2 + 4); });
  return mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
}

// ---------- floor, tiles, hills, clouds
flat(80, 80, 0xb9b3d6, 0, -.01, -6);
for (let i = -7; i <= 7; i++) for (let j = -8; j <= 5; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc5c0df, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// ---------- hero: the silicon square with a face
cyl(.95, 1.05, .34, M(0x8d86b8), 0, .17, 0, scene, true, 36);
cyl(.99, .99, .06, M(0xf4f0ff), 0, .37, 0, scene, true, 36);
box(.9, .27, .04, M(0x1b1c21), 0, .18, 1.04, scene, .012);
mesh(new THREE.PlaneGeometry(.82, .224), BASIC(0xffffff, { map: ctex(1540, 420, g => g.drawImage(logo, 0, 0, 1540, 420)), transparent: true }), 0, .18, 1.066, scene, false);
const BASE = grp(0, .44, 0);
box(1.75, .09, 1.2, M(0x2f9e6e), 0, 0, 0, BASE, .03);
for (let i = 0; i < 17; i++) box(.05, .03, .09, M(0xffcf3f), -.8 + i * .1, -.01, .64, BASE, 0, false);
const WIRES = [];
[[-.55, -.25], [.55, -.25], [-.55, .28], [.55, .28]].forEach(([x, z]) => [-.05, .02, .09].forEach(o => {
  const c = curve([[x, .06, z + o], [x * .55, .06, z + o], [x * .2, .06, z * .4 + o]]); tube(c, .009, M(0xffd84a), BASE); WIRES.push(c); }));
const DATA = Array.from({ length: 16 }, () => sph(.028, BASIC(0xfff6a0), 0, 0, 0, BASE, false, 8));

const HERO = grp(0, .42, 0);
box(.56, .34, .46, M(0x4a5170), 0, .19, 0, HERO, .06);
const DIE = box(.42, .05, .34, M(0x8fd8ff), 0, .385, 0, HERO, .015);
for (let i = 0; i < 7; i++) [-1, 1].forEach(s => box(.07, .035, .035, M(0xffcf3f), s * .31, .08, -.18 + i * .06, HERO, 0, false));
const faceTex = ctex(160, 120, (g, w, h, mood = "smile") => {
  g.clearRect(0, 0, w, h); g.fillStyle = "#fff6e4"; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 26); g.fill();
  g.strokeStyle = g.fillStyle = "#1d1a1f"; g.lineWidth = 7; g.lineCap = "round";
  if (mood === "money") { g.font = "900 46px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#1f8f55"; g.fillText("$", 52, 46); g.fillText("$", 108, 46); g.fillStyle = "#1d1a1f"; }
  else [52, 108].forEach(x => { g.beginPath(); g.arc(x, 44, mood === "worry" ? 13 : 11, 0, 7); g.fill(); });
  g.beginPath(); if (mood === "smile" || mood === "money") g.arc(80, 68, 24, .25, PI - .25); else if (mood === "o") g.arc(80, 86, 12, 0, 7); else g.arc(80, 102, 24, PI + .35, 2 * PI - .35); g.stroke();
});
mesh(new THREE.PlaneGeometry(.38, .285), BASIC(0xffffff, { map: faceTex, transparent: true }), 0, .2, .235, HERO, false);
let faceState = ""; const setFace = m => { if (m !== faceState) { redraw(faceTex, m); faceState = m; } };

// ---------- memory towers
const TOWERS = [[-1, -.25], [1, -.25], [-1, .28], [1, .28]].map(([s, z]) => {
  const g = grp(s * .62, .48, z); const layers = [];
  for (let j = 0; j < 6; j++) { const l = grp(0, j * .085, 0, g); box(.25, .07, .25, M(j % 2 ? 0xb98cff : 0x9a6ff0), 0, .04, 0, l, .012); layers.push(l); }
  box(.17, .02, .17, M(0xffcf3f), 0, .52, 0, g, 0, false);
  return { g, s, z, layers };
});

// ---------- wafer the square is cut from
const WAFER = grp(-2.05, 0, .15);
cyl(.05, .09, .5, M(0x8d86b8), 0, .25, 0, WAFER);
const wafTex = ctex(256, 256, (g) => { g.fillStyle = "#c9d6ea"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = hash(i * 9 + j) > .72 ? "#ff6b5a" : "#7fc4ee"; g.fillRect(i * 32 + 3, j * 32 + 3, 26, 26); } });
const WD = grp(0, .95, 0, WAFER); WD.rotation.x = -.45;
mesh(new THREE.CircleGeometry(.56, 40), BASIC(0xffffff, { map: wafTex }), 0, 0, .03, WD, false);
mesh(new THREE.TorusGeometry(.565, .03, 8, 40), M(0x6f7fa8), 0, 0, .03, WD);

// ---------- failed assembly and the bin
const BIN = grp(1.55, 0, .95);
mesh(new THREE.CylinderGeometry(.36, .28, .6, 24, 1, true), M(0xff6b5a, { side: THREE.DoubleSide }), 0, .3, 0, BIN);
mesh(new THREE.TorusGeometry(.36, .035, 8, 30), M(0xb83b34), 0, .6, 0, BIN).rotation.x = PI / 2;
const DUD = grp();
box(.62, .06, .44, M(0x2f9e6e), 0, 0, 0, DUD, .02); box(.22, .14, .2, M(0x4a5170), 0, .1, 0, DUD, .03);
[-.22, .22].forEach(x => box(.12, .24, .14, M(0x9a6ff0), x, .15, 0, DUD, .02));
box(.05, .02, .5, BASIC(0xff3b3b), .04, .22, 0, DUD, 0, false).rotation.y = .5;

// ---------- coin stacks: cost ($6,400) and price ($35,000), 1,000 dollars = .2 units
const UNIT = .2 / 1000;
function coinBlock(parent, y0, dollars, color, r) {
  const g = grp(0, y0, 0, parent), h = dollars * UNIT, n = Math.max(1, Math.round(h / .075)), ch = h / n;
  for (let i = 0; i < n; i++) cyl(r, r, ch * .86, M(color), (hash(i + dollars) - .5) * .025, ch * (i + .5), (hash(i + dollars + 5) - .5) * .025, g, true, 26);
  return g;
}
const COST = grp(-1.05, 0, -1.25);
let acc = 0;
const PARTS = [[900, 0x8fd8ff], [2900, 0xb98cff], [1100, 0x4fc08a], [1000, 0xff7a6a], [500, 0xffcf3f]].map(([d, c]) => { const g = coinBlock(COST, acc * UNIT, d, c, .3); acc += d; return g; });
const costSign = textPlane("COST $6,400", .95, .26, 0, 1.55, .1, COST, "#1d1a1f", "#ffffff", 68);
const PRICE = grp(1.05, 0, -1.25);
const priceBody = coinBlock(PRICE, 0, 35000, 0xffcf3f, .34);
const priceSign = textPlane("PRICE $30-40K", 1.05, .27, 0, 1.75, .4, PRICE, "#c8372f", "#ffffff", 62);
const TILL = Array.from({ length: 5 }, () => { const c = cyl(.07, .07, .025, M(0xffcf3f), 0, 0, 0, scene, true, 16); c.rotation.x = PI / 2; c.visible = false; return c; });
const FLY = Array.from({ length: 18 }, () => { const c = cyl(.09, .09, .03, M(0xffcf3f), 0, 0, 0, scene, true, 16); c.rotation.x = PI / 2; c.visible = false; return c; });
function arc(list, t, a, b, from, to, h) { if (t < a || t > b) return; list.forEach((m, i) => { const u = (t * .7 + i / list.length) % 1; m.visible = true; m.position.copy(vl(from, to, u)).add(V(0, Math.sin(u * PI) * h, 0)); m.rotation.z = t * 6 + i; }); }

// ---------- people
function person(x, z, shirt, ry = 0, parent = scene) { const g = grp(x, 0, z, parent); g.rotation.y = ry;
  [-.07, .07].forEach(a => cyl(.045, .045, .3, M(0x45506e), a, .15, 0, g));
  mesh(new THREE.CapsuleGeometry(.13, .2, 4, 12), M(shirt), 0, .48, 0, g);
  const head = grp(0, .82, 0, g); sph(.14, M(0xf2c29a), 0, 0, 0, head); const hair = sph(.148, M(0x4a3428), 0, .035, -.025, head); hair.scale.set(1, .85, .95);
  [-.048, .048].forEach(a => sph(.017, BASIC(0x1d1a1f), a, 0, .138, head, false, 8));
  const mouth = mesh(new THREE.TorusGeometry(.033, .008, 6, 12, PI), BASIC(0x1d1a1f), 0, -.052, .132, head, false); mouth.rotation.z = PI;
  const arms = [-1, 1].map(s => { const sh = grp(s * .16, .6, 0, g); cyl(.032, .032, .26, M(shirt), 0, -.12, 0, sh); sph(.042, M(0xf2c29a), 0, -.26, 0, sh); sh.rotation.z = s * .12; return sh; });
  return { g, head, mouth, arms }; }

// ---------- research lab
const LAB = grp(-3.7, 0, -1.6);
box(1.9, 1.35, .12, M(0xbfe3ff), 0, .68, -.55, LAB, .03);
box(1.96, .1, .5, M(0x5b9bd5), 0, 1.4, -.4, LAB, .03);
textPlane("RESEARCH", 1.1, .26, 0, 1.14, -.48, LAB);
const RES = [-.45, .45].map((x, i) => { const p = person(x, -.15, i ? 0xff9f68 : 0x7aa8ff, 0, LAB); box(.55, .05, .3, M(0xd8a86a), x, .42, .22, LAB, .01); box(.26, .18, .03, M(0x2e344a), x, .55, .2, LAB, .01); return p; });
const BLUEPRINT = textPlane("NEXT CHIP", .9, .34, 0, 1.75, -.4, LAB, "#2f6fd0", "#ffffff", 76);

// ---------- software: CUDA blocks, developer, screen
const CODE = grp(-2.45, 0, 1.15);
const BLOCKS = ["CUDA", "2006", "TODAY"].map((s, i) => { const g = grp(0, i * .36, 0, CODE); box(.9, .34, .5, M([0x4f8ef0, 0x6aa6ff, 0x8cbcff][i]), 0, .17, 0, g, .04); textPlane(s, .7, .2, 0, .17, .256, g, "#1d2c55", "#ffffff", 90); return g; });
const DEV = grp(-1.5, 0, 1.75);
const dev = person(0, -.25, 0x6fd0a0, 0, DEV);
box(.66, .05, .38, M(0xd8a86a), 0, .45, .1, DEV, .01); [-.28, .28].forEach(x => cyl(.02, .02, .44, M(0x8b90a0), x, .22, .1, DEV));
const scrTex = ctex(256, 176, (g, w, h, bad = false) => { g.fillStyle = bad ? "#3a1518" : "#12283a"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = bad ? "#ff6161" : ["#6dff9a", "#8fdcff", "#ffd84a"][i % 3]; g.fillRect(16 + (i % 3) * 14, 18 + i * 25, 90 + hash(i) * 110, 12); }
  if (bad) { g.strokeStyle = "#fff"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.moveTo(88, 50); g.lineTo(168, 130); g.moveTo(168, 50); g.lineTo(88, 130); g.stroke(); } });
const SCR = grp(.02, .66, .14, DEV); box(.5, .36, .04, M(0x2b2733), 0, 0, 0, SCR, .015); mesh(new THREE.PlaneGeometry(.45, .31), BASIC(0xffffff, { map: scrTex }), 0, 0, .024, SCR, false);
let scrBad = null;
const RIVAL = grp(-.55, 0, 1.95);
cyl(.2, .24, .36, M(0x8d86b8), 0, .18, 0, RIVAL);
box(.42, .24, .34, M(0xff9f43), 0, .48, 0, RIVAL, .05);
textPlane("OTHER", .34, .1, 0, .48, .175, RIVAL, "#fff6e4", "#1d1a1f", 90);

// ---------- queue of buyers
const QUEUE = Array.from({ length: 10 }, (_, i) => { const p = person(1.35 + i * .34, 1.15 - i * .2, [0x7aa8ff, 0xb98cff, 0xff9f68, 0x6fd0a0, 0xffd84a][i % 5], -1.1); return p; });

// ---------- packaging factory with a slow conveyor
const FAC = grp(3.6, 0, -2.0);
box(1.6, .85, .8, M(0xf6c9a8), 0, .43, -.2, FAC, .04);
[-.4, .1].forEach(x => cyl(.09, .12, .65, M(0xe8e0d6), x, 1.1, -.3, FAC));
textPlane("PACKAGING", 1.2, .26, 0, .62, .21, FAC);
box(1.8, .1, .34, M(0x4a4450), -.1, .2, .5, FAC, .02);
const BELT = Array.from({ length: 3 }, () => { const g = grp(0, .32, .5, FAC); box(.24, .08, .2, M(0x2f9e6e), 0, 0, 0, g, .01); box(.11, .06, .1, M(0x4a5170), 0, .07, 0, g, .01); return g; });

// ---------- the dollar bar: 20 slabs of five cents
const BAR = grp(0, 0, 2.95);
const SLABS = Array.from({ length: 20 }, (_, i) => { const mat = new THREE.MeshToonMaterial({ color: 0xffcf3f, gradientMap: GM }); const g = grp(-1.14 + i * .12, 0, 0, BAR); box(.1, .24, .42, mat, 0, .12, 0, g, .02); return { g, mat }; });

// ---------- rented racks
const RENT = grp(3.1, 0, 1.55);
const rentRack = build("ServerRack", { shadow: false }); rentRack.scale.setScalar(2.5); RENT.add(rentRack);
const clockTex = ctex(160, 160, (g, w, h, a = 0) => { g.clearRect(0, 0, w, h); g.fillStyle = "#fffdf4"; g.strokeStyle = "#1d1a1f"; g.lineWidth = 10; g.beginPath(); g.arc(80, 80, 70, 0, 7); g.fill(); g.stroke(); g.lineCap = "round"; g.beginPath(); g.moveTo(80, 80); g.lineTo(80 + Math.sin(a) * 52, 80 - Math.cos(a) * 52); g.moveTo(80, 80); g.lineTo(80 + Math.sin(a / 12) * 34, 80 - Math.cos(a / 12) * 34); g.stroke(); });
mesh(new THREE.PlaneGeometry(.46, .46), BASIC(0xffffff, { map: clockTex, transparent: true }), 0, 1.6, .1, RENT, false);
const renter = person(2.45, 1.75, 0xb98cff, .5);

// ---------- big buyers design their own
const BIG = [["GOOGLE", -1.75, 0x7fd8a0], ["AMAZON", 1.75, 0xffb45e]].map(([n, x, c]) => { const g = grp(x, 0, -4.4);
  box(1.5, 1.9, .9, M(0xeef1f7), 0, .95, 0, g, .06); textPlane(n, 1.2, .3, 0, 1.6, .46, g, "#2e3a5c", "#ffffff", 80);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(.24, .24, .02, M(0x8fd8ff), -.4 + i * .4, .35 + j * .35, .46, g, 0, false);
  const chip = grp(0, 1.9, 0, g); box(.6, .26, .5, M(c), 0, .16, 0, chip, .05); box(.3, .06, .26, M(0x4a5170), 0, .32, 0, chip, .01);
  return { g, chip }; });

// ---------- the new tiny square (the loop back to the start)
const SEED = grp(0, 0, 4.45);
cyl(.34, .4, .34, M(0x8d86b8), 0, .17, 0, SEED); cyl(.37, .37, .05, M(0xf4f0ff), 0, .36, 0, SEED);
const seedChip = grp(0, .39, 0, SEED); box(.2, .1, .18, M(0x8fd8ff), 0, .05, 0, seedChip, .02);
[-.04, .04].forEach(a => sph(.014, BASIC(0x1d1a1f), a, .06, .095, seedChip, false, 8));

// ---------- easter egg crate
const EGG = grp(-3.25, 0, 2.5); box(.6, .42, .42, M(0xd8a86a), 0, .21, 0, EGG, .03); textPlane("inya.tv", .48, .18, 0, .22, .216, EGG, "#fff6e4", "#c8372f", 120);

addOutlines();

// ---------- timeline
const _sky = new THREE.Color();
function updateWorld(t) {
  const dusk = bump(t, E.until, E.wrong + 3, 1.2);
  _sky.copy(SKY).lerp(DUSK, dusk * .8); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  // hero
  let mood = "smile";
  if (t > E.barely && t < E.stack) mood = "worry";
  if (t > E.mistake && t < E.addlast) mood = "o";
  if (t > E.until && t < E.wrong) mood = "money";
  if (t > E.wrong && t < E.research) mood = "o";
  if (t > E.tryother && t < E.lockin + 1) mood = "worry";
  setFace(mood);
  const onBase = sm(E.base - .1, E.base + .5, t);
  HERO.position.y = .42 + onBase * .07 + Math.abs(Math.sin(t * 2.4)) * .012;
  HERO.rotation.y = Math.sin(t * .9) * .06;
  pop(WAFER, t, E.square - .2, E.pieces);
  WD.rotation.z = Math.sin(t * .5) * .15;
  DIE.scale.setScalar(1 + bump(t, E.silicon900 - .2, E.silicon900 + 1.8, .2) * .25);

  // memory: far apart first, then side by side on the base
  TOWERS.forEach((o, i) => {
    o.g.visible = t > E.stack - .1;
    o.layers.forEach((l, j) => pop(l, t, E.stack + i * .18 + j * .1));
    const x = o.s * (.82 - onBase * .27);
    o.g.position.set(x, .42 + onBase * .07, o.z);
  });
  pop(BASE, t, E.base - .15);
  DATA.forEach((m, i) => { m.visible = t > E.base + .8; const c = WIRES[i % WIRES.length]; m.position.copy(c.getPointAt((t * .8 + i * .23) % 1)); });

  // a bad join: one assembly falls in the bin
  pop(BIN, t, E.mistake - .3, E.until);
  const fall = seg(t, E.onebad + .2, E.onebad + 1.5);
  DUD.visible = t > E.onebad - .3 && fall < 1;
  DUD.position.copy(vl(V(.2, 1.7, .9), V(1.55, .45, .95), eIn(fall))).add(V(0, Math.sin(fall * PI) * .5, 0));
  DUD.rotation.set(fall * 3, fall * 2, fall * 4);

  // cost coins, block by block
  [E.memcost, E.silicon900 - .1, E.base + 1.2, E.waste, E.addlast].forEach((at, k) => {
    const idx = [1, 0, 2, 3, 4][k], g = PARTS[idx], u = eOut(seg(t, at, at + .5));
    g.visible = u > .001; g.position.y = [0, 900, 3800, 4900, 5900][idx] * UNIT + (1 - u) * 1.4;
  });
  pop(costSign, t, E.costs6400 - .2);
  const rise = eOut(seg(t, E.sells - .2, E.sells + 2.2));
  PRICE.visible = rise > .001; priceBody.scale.y = Math.max(.001, rise);
  pop(priceSign, t, E.sells);

  // flying coins: to the research lab, later to the till
  FLY.forEach(m => m.visible = false); TILL.forEach(m => m.visible = false);
  arc(FLY, t, E.research - .6, E.chipisnt - .2, V(1.05, 3.2, -1.25), V(-3.7, 1.3, -1.6), 1.2);
  arc(TILL, t, E.byhour - .3, E.biggest - .2, V(2.5, .7, 1.95), V(3.0, .8, 1.85), .3);

  pop(LAB, t, E.design - .4);
  pop(BLUEPRINT, t, E.design);
  RES.forEach((p, i) => { p.arms.forEach((a, j) => a.rotation.x = -1.2 + Math.sin(t * 9 + i * 2 + j * PI) * .2); p.head.rotation.y = Math.sin(t * 1.3 + i) * .25; });

  // software
  BLOCKS.forEach((b, i) => pop(b, t, [E.cuda - .2, E.years - .1, E.ontop][i]));
  pop(DEV, t, E.ontop - .5);
  const bad = t > E.rewrite - .2 && t < E.queue;
  if (bad !== scrBad) { redraw(scrTex, bad); scrBad = bad; }
  dev.arms.forEach((a, j) => a.rotation.x = bad ? -2.6 + Math.sin(t * 6 + j) * .15 : -1.15 + Math.sin(t * 10 + j * PI) * .15);
  pop(RIVAL, t, E.tryother - .1, E.queue);

  // queue and factory
  QUEUE.forEach((p, i) => { pop(p.g, t, E.queue - .3 + i * .14, E.lastq - .2); p.g.position.y = Math.abs(Math.sin(t * 5 + i)) * .045; });
  pop(FAC, t, E.factories - .5);
  BELT.forEach((b, i) => { const u = (t * .16 + i / 3) % 1; b.position.x = .7 - u * 1.6; });

  // the dollar
  BAR.visible = t > E.lastq - .2 && t < E.rent;
  SLABS.forEach((s, i) => {
    pop(s.g, t, E.lastq + i * .05, E.rent - .4);
    let c = 0xffcf3f;
    if (t > E.cents75 && i < 5) c = 0x8b8fa0;
    if (t > E.running - .1 && i >= 5 && i < 9) c = 0x5b9bf0;
    if (t > E.cents56 && i >= 9) c = 0x3fcf6a;
    s.mat.color.setHex(c);
    s.g.position.y = (t > E.cents56 && i >= 9) ? Math.abs(Math.sin(t * 5 - i * .4)) * .05 : 0;
  });

  pop(RENT, t, E.rent - .5); pop(renter.g, t, E.rent - .3);
  redraw(clockTex, t * 4); clockTex.needsUpdate = true;
  renter.arms[1].rotation.x = -1.6 + Math.sin(t * 6) * .3;
  

  BIG.forEach((b, i) => { pop(b.g, t, E.biggest - .2 + i * .25); pop(b.chip, t, E.own - .2 + i * .25); b.chip.rotation.y = t * .7; });
  pop(SEED, t, E.begins - .5);
  seedChip.position.y = .39 + Math.abs(Math.sin(t * 3)) * .02;
}

// ---------- camera (one continuous move)
const orbit = (c, at, r = .35) => t => V(c[0] + Math.sin((t - at) * .7) * r, c[1], c[2]);
const push = (a, b, t0, t1) => t => vl(V(...a), V(...b), ease(seg(t, t0, t1)));
const KF = [
  { t: 0, p: push([3.0, 4.6, 7.5], [.5, 1.55, 3.0], 0, 2.6), l: push([0, .6, -.5], [0, .75, 0], 0, 2.6), f: 36, g: .01 },
  { t: E.barely - .2, p: V(-.5, 1.2, 2.5), l: V(0, .7, 0), f: 32, g: .8 },
  { t: E.nowhere - .2, p: V(-1.6, 2.4, 6.0), l: V(-.6, .7, 0), f: 40, g: 1.0 },
  { t: E.stack - .3, p: V(.8, 2.8, 6.2), l: V(0, .7, 0), f: 36, g: 1.0 },
  { t: E.memcost - .4, p: V(.2, 2.0, 4.6), l: V(-.6, .7, -.8), f: 38, g: 1.0 },
  { t: E.silicon900 - .3, p: V(-.6, 2.0, 4.2), l: V(-.1, .7, -.2), f: 36, g: .9 },
  { t: E.pieces - .2, p: V(0, 3.9, 3.2), l: V(0, .5, 0), f: 36, g: 1.0 },
  { t: E.base - .1, p: V(1.5, 2.6, 2.9), l: V(0, .55, 0), f: 36, g: 1.0 },
  { t: E.wires - .2, p: orbit([.3, 2.1, 2.5], E.wires, .5), l: V(0, .55, .05), f: 34, g: .9 },
  { t: E.packaging - .3, p: V(-1.8, 2.4, 4.4), l: V(-.2, .6, -.4), f: 38, g: 1.0 },
  { t: E.mistake - .3, p: V(1.0, 2.0, 4.6), l: V(.7, .7, .6), f: 36, g: .8 },
  { t: E.onebad - .2, p: V(2.2, 2.6, 4.2), l: V(1.2, .6, .9), f: 36, g: .8 },
  { t: E.waste - .3, p: V(.3, 2.2, 4.8), l: V(-.6, .9, -1.0), f: 38, g: 1.0 },
  { t: E.addlast - .2, p: V(-2.2, 1.9, 3.6), l: V(-.95, 1.0, -1.25), f: 38, g: 1.0 },
  { t: E.haveall - .2, p: V(.6, 2.7, 6.0), l: V(0, .8, -.4), f: 38, g: 1.1 },
  { t: E.until - .2, p: V(.45, 1.15, 2.2), l: V(0, .66, 0), f: 30, g: .7 },
  { t: E.sells - .5, p: push([.9, 2.0, 7.0], [1.2, 6.2, 12.5], E.sells, E.sells + 2.4), l: push([.4, .9, -1.2], [0, 3.4, -1.25], E.sells, E.sells + 2.4), f: 44, g: .9 },
  { t: E.fivetimes - .2, p: V(-1.6, 3.6, 12.5), l: V(0, 3.2, -1.25), f: 42, g: 1.4 },
  { t: E.allprofit - .2, p: V(1.8, 7.6, 3.4), l: V(1.05, 6.6, -1.25), f: 40, g: 1.3 },
  { t: E.design - .4, p: V(-2.6, 2.5, 4.8), l: V(-3.7, 1.0, -1.6), f: 40, g: 1.3 },
  { t: E.research - .3, p: V(-1.0, 4.2, 7.6), l: V(-1.6, 1.8, -1.4), f: 42, g: 1.1 },
  { t: E.chipisnt - .2, p: V(.5, 1.6, 3.0), l: V(0, .72, 0), f: 34, g: 1.2 },
  { t: E.cuda - .3, p: V(-1.9, 3.2, 5.0), l: V(-2.45, -.1, 1.15), f: 32, g: 1.0 },
  { t: E.years - .2, p: V(-3.4, 2.6, 4.9), l: V(-2.4, .55, 1.15), f: 32, g: .9 },
  { t: E.ontop - .2, p: V(-1.7, 2.3, 5.6), l: V(-1.95, .7, 1.3), f: 36, g: 1.0 },
  { t: E.tryother - .2, p: V(.3, 2.2, 5.6), l: V(-.9, .3, 1.85), f: 36, g: 1.0 },
  { t: E.rewrite - .3, p: V(-1.25, 1.35, 4.0), l: V(-1.45, .7, 1.85), f: 32, g: .9 },
  { t: E.lockin - .3, p: orbit([-1.8, 2.9, 6.2], E.lockin, .4), l: V(-1.6, .6, 1.3), f: 38, g: 1.0 },
  { t: E.queue - .3, p: V(.4, 3.0, 6.6), l: V(2.1, .5, .3), f: 40, g: 1.0 },
  { t: E.factories - .3, p: V(2.2, 2.3, 3.4), l: V(3.5, .65, -1.9), f: 40, g: 1.1 },
  { t: E.short - .3, p: V(-.8, 4.2, 8.6), l: V(1.4, .9, -.8), f: 42, g: 1.2 },
  { t: E.lastq - .3, p: V(0, 4.6, 9.8), l: V(0, .3, 2.95), f: 36, g: 1.1 },
  { t: E.cents75 - .3, p: V(1.0, 4.2, 9.6), l: V(0, .3, 2.95), f: 36, g: .9 },
  { t: E.running - .3, p: V(-1.0, 5.0, 9.2), l: V(0, .3, 2.95), f: 36, g: 1.0 },
  { t: E.cents56 - .3, p: V(.4, 3.4, 9.4), l: V(0, .35, 2.95), f: 36, g: .9 },
  { t: E.rent - .4, p: V(1.6, 2.1, 5.6), l: V(2.85, .9, 1.6), f: 36, g: 1.1 },
  { t: E.byhour - .2, p: V(3.6, 1.7, 5.0), l: V(2.85, 1.0, 1.6), f: 34, g: .9 },
  { t: E.biggest - .4, p: V(.3, 4.4, 6.6), l: V(0, 1.4, -4.4), f: 44, g: 1.3 },
  { t: E.own - .2, p: V(2.7, 8.6, 5.4), l: V(0, 1.6, -3.4), f: 46, g: 1.2 },
  { t: E.begins - .4, p: push([1.8, 5.2, 11.0], [-.6, 4.4, 11.0], E.begins, E.tiny2), l: V(0, .9, -.6), f: 44, g: 1.4 },
  { t: E.tiny2 - .5, p: V(.3, 1.05, 6.2), l: V(0, .45, 4.45), f: 30, g: 1.5 },
];
const ev = x => t => typeof x === "function" ? x(t) : (x.clone ? x.clone() : x);
function camK(i, t) { const k = KF[i], raw = { p: ev(k.p)(t), l: ev(k.l)(t), f: ev(k.f)(t) };
  if (i === 0 || t - k.t >= k.g) return raw; const b = sm(0, 1, (t - k.t) / k.g), q = camK(i - 1, t);
  return { p: q.p.lerp(raw.p, b), l: q.l.lerp(raw.l, b), f: lerp(q.f, raw.f, b) }; }
function camAt(t) { let i = 0; while (i < KF.length - 1 && KF[i + 1].t <= t) i++; return camK(i, t); }

// ---------- overlays
const ovl = document.getElementById("ovl"), OVS = [];
function O(html, a, b, pos, o = {}) { const d = document.createElement("div"); d.className = "ov"; d.innerHTML = html; ovl.insertBefore(d, document.getElementById("flash")); OVS.push({ d, a, b, pos, o }); return d; }
const FX = (x, y) => () => [x, y];
const lab = (txt, cls = "") => `<div class="lab ${cls}">${txt}</div>`;
const mx = (txt, cls = "") => `<div class="r2"><div class="mk x">\u2715</div>${lab(txt, cls)}</div>`;
const mk = (txt, cls = "") => `<div class="r2"><div class="mk ok">\u2713</div>${lab(txt, cls)}</div>`;
const tag = txt => `<div class="pill tag">${txt}</div>`;
const name = (top, txt) => `<div class="lab big"><small>${top}</small>${txt}</div>`;
const stamp = txt => `<div class="stamp" style="color:#c92a2a;border-color:#c92a2a">${txt}</div>`;
const badge = (b, s) => `<div class="badge"><b>${b}</b><span>${s}</span></div>`;
const TOP = FX(540, 395), LOW = FX(540, 1190);

O(mk("AN AI CHIP?", "green"), .15, E.square - .1, TOP);
O(lab("A SQUARE OF SILICON", "cyan wide"), E.square, E.barely - .6, TOP);
O(mx("CAN BARELY DO ANYTHING", "red wide"), E.barely - .5, E.nowhere + .15, TOP);
O(tag("NOWHERE FOR THE NUMBERS"), E.nowhere + .2, E.stack - .1, TOP);
O(lab("STACKED MEMORY", "cyan"), E.stack, E.fastmem - .2, TOP);
O(name("THAT'S THE", "FAST MEMORY"), E.fastmem - .1, E.memcost - .2, TOP);
O(badge("\u2248 $2,900", "MEMORY \u00B7 EPOCH AI ESTIMATE"), E.memcost, E.silicon900 - .2, TOP);
O(badge("\u2248 $900", "THE SILICON ITSELF"), E.silicon900, E.pieces - .1, TOP);
O(tag("STILL STRANGERS"), E.pieces, E.base - .1, TOP);
O(lab("SIDE BY SIDE", "yel"), E.base, E.wires - .1, TOP);
O(lab("TINY WIRES", "yel"), E.wires, E.packaging - .2, TOP);
O(name("THAT'S", "ADVANCED PACKAGING"), E.packaging - .1, E.fewfac - .1, TOP);
O(lab("VERY FEW CAN DO IT", "red wide"), E.fewfac, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.onebad - .2, FX(540, 450), { slam: 1, rot: -7 });
O(mx("ONE BAD JOIN", "red"), E.onebad, E.waste - .2, TOP);
O(badge("+ $1,000", "WASTE, SPREAD OVER GOOD CHIPS"), E.waste, E.addlast - .2, TOP);
O(tag("NVIDIA B200"), E.addlast, E.costs6400 - .2, TOP);
O(badge("\u2248 $6,400", "TO MAKE \u00B7 EPOCH AI ESTIMATE"), E.costs6400, E.haveall - .1, TOP);
O(`<div class="card"><h4>NOW YOU HAVE IT ALL</h4><div class="row on"><span class="tk">\u2713</span>silicon</div><div class="row on"><span class="tk">\u2713</span>memory</div><div class="row on"><span class="tk">\u2713</span>packaging</div></div>`, E.haveall, E.until - .1, FX(540, 450));
O(lab("UNTIL\u2026", "yel big"), E.until, E.sells - .2, TOP);
O(badge("$30,000\u201340,000", "REPORTED SELLING PRICE"), E.sells, E.fivetimes - .1, TOP);
O(lab("ABOUT 5\u00D7 THE COST", "red wide"), E.fivetimes, E.allprofit - .1, TOP);
O(lab("ALL PROFIT?", "yel"), E.allprofit, E.wrong - .05, TOP);
O(stamp("WRONG"), E.wrong, E.design - .1, FX(540, 620), { slam: 1, rot: 7 });
O(lab("DESIGN THE NEXT CHIP", "cyan wide"), E.design, E.research - .15, TOP);
O(badge("$7.5 BILLION", "RESEARCH IN 3 MONTHS"), E.research - .05, E.chipisnt - .1, TOP);
O(tag("NOT JUST A CHIP"), E.chipisnt, E.cuda - .2, TOP);
O(name("THAT'S", "CUDA"), E.cuda - .1, E.years - .1, TOP);
O(tag("\u23E9 ABOUT 20 YEARS"), E.years, E.ontop - .1, TOP);
O(lab("CODE ON TOP OF IT", "cyan wide"), E.ontop, E.tryother + .3, TOP);
O(tag("\u23E9 ONE DAY"), E.tryother + .35, E.rewrite - .3, TOP);
O(mx("REWRITE AND RETEST", "red wide"), E.rewrite - .2, E.lockin - .2, TOP);
O(name("THAT'S THE", "LOCK-IN"), E.lockin - .1, E.queue - .2, TOP);
O(lab("EVERYONE QUEUES", "yel wide"), E.queue, E.factories - .2, TOP);
O(mx("PACKING TOO SLOW", "red wide"), E.factories, E.short - .1, TOP);
O(lab("THE PRICE STAYS HIGH", "yel wide"), E.short, E.lastq - .55, TOP);
O(tag("LAST QUARTER \u00B7 $1"), E.lastq - .45, E.cents75 - .2, LOW);
O(badge("\u2248 75\u00A2", "LEFT AFTER MAKING THE PRODUCTS"), E.cents75, E.running - .2, LOW);
O(lab("RESEARCH \u00B7 RUNNING \u00B7 TAX", "blue wide"), E.running, E.cents56 - .2, LOW);
O(badge("\u2248 56\u00A2", "STILL PROFIT"), E.cents56, E.rent - .3, LOW);
O(lab("SO MANY JUST RENT", "cyan wide"), E.rent - .1, E.byhour - .1, TOP);
O(badge("\u2248 $3 / HOUR", "OLDER H100 CHIP, TYPICAL RATE"), E.byhour, E.biggest + .3, TOP);
O(tag("THE BIGGEST BUYERS"), E.biggest + .4, E.own - .1, TOP);
O(lab("THEIR OWN CHIPS", "yel wide"), E.own, E.begins - .2, TOP);
O(lab("IT STARTS WITH\u2026", "cyan wide"), E.begins, E.tiny2 - .2, TOP);
O(lab("ONE TINY SQUARE", "yel wide"), E.tiny2, E.end + 1, TOP);

function updateOverlays(t) {
  for (const it of OVS) {
    if (t < it.a - .01 || t > it.b + .25) { if (it.on) { it.d.style.opacity = 0; it.on = false; } continue; }
    const i = clamp((t - it.a) / .26), o = clamp((t - it.b) / .2);
    let s = it.o.slam ? lerp(2.3, 1, eIn(i)) : backOut(i); s *= 1 - o * .15;
    const op = Math.min(1, i * 4) * (1 - o); const [x, y] = it.pos();
    it.d.style.opacity = op; it.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${it.o.rot || 0}deg)`; it.on = true;
  }
}
const grain = document.getElementById("grain"), flash = document.getElementById("flash");
const FLASHES = [[E.mistake, .35], [E.until, .3], [E.wrong, .4]];
host.render = (t) => {
  if ((host.__n = (host.__n || 0) + 1) <= 3) for (const tx of TEX) tx.needsUpdate = true;
  updateWorld(t);
  const c = camAt(t); const drift = V(Math.sin(t * .37) * .015, Math.sin(t * .29 + 1) * .012, 0);
  camera.position.copy(c.l.clone().add(c.p.sub(c.l).multiplyScalar(1.15))).add(drift); camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l);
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
