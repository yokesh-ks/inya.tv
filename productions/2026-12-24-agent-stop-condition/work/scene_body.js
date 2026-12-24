// ================= THE STOP CONDITION: one circular track =================
const END = E.end;
const SKY = new THREE.Color(0xcfe9f4), NIGHT = new THREE.Color(0x3b3f6e);
scene.fog = new THREE.Fog(SKY.getHex(), 22, 55);
const hemi = new THREE.HemisphereLight(0xffffff, 0x9a90a8, 1.55); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff2d8, 1.45); key.position.set(-3, 7, 5); scene.add(key);

const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, ol = true, s = 18) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, parent, ol);
const flat = (w, d, color, x, y, z, parent = scene) => { const m = mesh(new THREE.PlaneGeometry(w, d), M(color), x, y, z, parent, false); m.rotation.x = -PI / 2; return m; };
const pop = (g, t, at, out) => { let s = backOut(seg(t, at, at + .4)); if (out !== undefined) s *= 1 - sm(out, out + .3, t); g.visible = s > .001; g.scale.setScalar(Math.max(s, .001)); };
function textPlane(txt, w, h, x, y, z, parent = scene, bg = "#2e3a5c", fg = "#ffffff", px = 64) {
  const tex = ctex(512, Math.round(512 * h / w), (g, cw, ch) => { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, cw, ch, 24); g.fill(); g.fillStyle = fg; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, cw / 2, ch / 2 + 4); });
  return mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
}
// a plane whose canvas is redrawn only when its state changes
function board(w, h, cw, ch, draw, x, y, z, parent, init) {
  const tex = ctex(cw, ch, (g, a, b, s = init) => draw(g, a, b, s));
  const m = mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
  let last = String(init); m.set = s => { if (String(s) !== last) { last = String(s); redraw(tex, s); } }; return m;
}
const card = (g, w, h, fill) => { g.clearRect(0, 0, w, h); g.fillStyle = fill; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 24); g.fill(); g.strokeStyle = "#1d1a1f"; g.lineWidth = 9; g.stroke(); };
const word = (g, s, x, y, px, c) => { g.fillStyle = c; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

// ---------- floor, hills, clouds, the track
const R = 2.0;
flat(80, 80, 0xb9b3d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc5c0df, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });
const TRACK = grp(0, .03, 0);
const trackRing = mesh(new THREE.RingGeometry(R - .3, R + .3, 80), M(0x6d6894), 0, 0, 0, TRACK, false); trackRing.rotation.x = -PI / 2;
[R - .31, R + .31].forEach(r => mesh(new THREE.TorusGeometry(r, .03, 8, 90), M(0xf4f0ff), 0, .02, 0, TRACK).rotation.x = PI / 2);
const DASHES = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * PI * 2; const g = grp(Math.sin(a) * R, .02, Math.cos(a) * R, TRACK); g.rotation.y = a + PI / 2;
  const m = mesh(new THREE.ConeGeometry(.09, .2, 3), M(0xffcf3f), 0, 0, 0, g, false); m.rotation.x = PI / 2; m.scale.z = .15; return g; });

// ---------- centre: the code terminal
const HUB = grp();
cyl(.42, .5, .3, M(0x8d86b8), 0, .15, 0, HUB); cyl(.07, .09, .35, M(0x55607e), 0, .45, 0, HUB);
const scr = grp(0, .95, 0, HUB); box(1.15, .78, .08, M(0x2b2733), 0, 0, 0, scr, .03);
const SCREEN = board(1.05, .68, 420, 272, (g, w, h, s) => {
  const [mode, label] = String(s).split("|");
  g.fillStyle = mode === "bad" ? "#3a1518" : mode === "ok" ? "#123524" : "#12283a"; g.fillRect(0, 0, w, h);
  if (label) return word(g, label, w / 2, h / 2, label.length > 8 ? 54 : 84, mode === "bad" ? "#ff7b7b" : mode === "ok" ? "#6dff9a" : "#8fdcff");
  for (let i = 0; i < 7; i++) { g.fillStyle = ["#6dff9a", "#8fdcff", "#ffd84a"][i % 3]; g.fillRect(24 + (i % 3) * 22, 28 + i * 33, 110 + hash(i) * 210, 16); }
}, 0, 0, .045, scr, "code");

// ---------- robots
function bot(bodyCol, parent = scene) {
  const g = grp(0, 0, 0, parent), inner = grp(0, 0, 0, g);
  [-.13, .13].forEach(x => { const w = cyl(.09, .09, .09, M(0x3b3550), x, .09, 0, inner); w.rotation.z = PI / 2; });
  box(.42, .36, .32, M(bodyCol), 0, .36, 0, inner, .09);
  const head = grp(0, .76, 0, inner); box(.52, .4, .38, M(bodyCol), 0, 0, 0, head, .12);
  cyl(.012, .012, .14, M(0x55607e), 0, .26, 0, head); const tip = sph(.045, M(0xffcf3f), 0, .34, 0, head);
  const face = board(.4, .29, 160, 116, (c, w, h, mood) => {
    card(c, w, h, "#fff6e4"); c.strokeStyle = c.fillStyle = "#1d1a1f"; c.lineWidth = 7; c.lineCap = "round";
    if (mood === "dizzy") [52, 108].forEach(x => { c.beginPath(); c.moveTo(x - 11, 33); c.lineTo(x + 11, 55); c.moveTo(x + 11, 33); c.lineTo(x - 11, 55); c.stroke(); });
    else if (mood === "sly") [52, 108].forEach(x => { c.beginPath(); c.moveTo(x - 14, 42); c.lineTo(x + 14, 48); c.stroke(); });
    else [52, 108].forEach(x => { c.beginPath(); c.arc(x, 44, mood === "worry" ? 13 : 10, 0, 7); c.fill(); });
    c.beginPath(); if (mood === "smile" || mood === "sly") c.arc(80, 66, 22, .25, PI - .25); else if (mood === "o" || mood === "dizzy") c.arc(80, 84, 11, 0, 7); else c.arc(80, 100, 22, PI + .35, 2 * PI - .35); c.stroke();
  }, 0, 0, .196, head, "smile");
  const arms = [-1, 1].map(s => { const sh = grp(s * .26, .48, 0, inner); cyl(.035, .035, .24, M(0x55607e), 0, -.11, 0, sh); sph(.055, M(bodyCol), 0, -.25, 0, sh); sh.rotation.z = s * .2; return sh; });
  return { g, inner, head, face, arms, tip };
}
const HERO = bot(0x4f8ef0);
const CHECKER = bot(0xff9f43); CHECKER.g.position.set(0, .0, -2.75); CHECKER.g.scale.setScalar(1.15);
const booth = grp(0, 0, -3.0);
box(1.3, 1.45, .1, M(0xf6c9a8), 0, .73, -.25, booth, .03); box(1.4, .12, .5, M(0xc8372f), 0, 1.52, -.1, booth, .03);
textPlane("CHECKER", .95, .24, 0, 1.3, -.19, booth);
const VERDICT = board(.55, .4, 220, 160, (g, w, h, s) => { const ok = s === "ok"; card(g, w, h, ok ? "#38c172" : "#ff4b4b"); word(g, ok ? "\u2713" : "NO", w / 2, h / 2 + 4, 96, "#fff"); }, .72, 1.0, -2.45, scene, "no");

// ---------- the test gate (right side of the track)
const TEST = grp(R, 0, 0);
[-.52, .52].forEach(x => box(.14, 1.55, .14, M(0xf4f0ff), x, .78, 0, TEST, .03));
box(1.22, .2, .2, M(0x55607e), 0, 1.6, 0, TEST, .04);
textPlane("TEST", .6, .2, 0, 1.6, .105, TEST, "#55607e", "#ffffff", 96); textPlane("TEST", .6, .2, 0, 1.6, -.105, TEST, "#55607e", "#ffffff", 96).rotation.y = PI;
const lampMat = new THREE.MeshBasicMaterial({ color: 0x8b8fa0 });
const LAMP = sph(.17, lampMat, 0, 1.9, 0, TEST);
const PAPER = grp(.95, 0, .1, TEST); cyl(.05, .07, .6, M(0x8d86b8), 0, .3, 0, PAPER);
const paperB = board(.62, .72, 248, 288, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "TEST", w / 2, 44, 46, "#6b5a4a");
  if (s === "hacked") { word(g, "return", w / 2, 130, 52, "#c8372f"); word(g, "true", w / 2, 195, 68, "#c8372f"); }
  else ["2 + 2 = 4?", "login works?", "saves file?"].forEach((l, i) => word(g, l, w / 2, 110 + i * 62, 34, "#1d1a1f")); }, 0, .95, 0, PAPER, "real");
const CAGE = grp(.95, .95, .1, TEST);
for (let i = 0; i < 6; i++) box(.025, .95, .025, M(0x55607e), -.36 + i * .145, 0, .14, CAGE);
[-.48, .48].forEach(y => box(.8, .07, .34, M(0x55607e), 0, y, 0, CAGE, .02));
const LOCK = grp(.0, -.1, .2, CAGE); box(.24, .2, .08, M(0xffcf3f), 0, 0, 0, LOCK, .03); mesh(new THREE.TorusGeometry(.075, .022, 8, 20, PI), M(0x8b8fa0), 0, .1, 0, LOCK);

// ---------- the stop gate (left side of the track)
const STOP = grp(-R, 0, 0);
box(.18, .9, .18, M(0x55607e), -.55, .45, 0, STOP, .03);
const BOOM = grp(-.55, .82, 0, STOP);
for (let i = 0; i < 6; i++) box(.19, .11, .11, M(i % 2 ? 0xf4f0ff : 0xff4b4b), .1 + i * .19, 0, 0, BOOM, .015);
const COUNT = board(.7, .7, 256, 256, (g, w, h, s) => { card(g, w, h, +s === 0 ? "#ff4b4b" : "#fffdf4"); word(g, "TRIES LEFT", w / 2, 52, 34, +s === 0 ? "#fff" : "#6b5a4a"); word(g, String(s), w / 2, 155, 150, +s === 0 ? "#fff" : "#1d1a1f"); }, -1.15, 1.45, -.45, STOP, "5"); COUNT.rotation.y = .55;
const NOTE = grp(-.75, 0, .75, STOP); cyl(.05, .07, .55, M(0x8d86b8), 0, .28, 0, NOTE);
const noteB = board(.66, .72, 264, 288, (g, w, h, n) => { card(g, w, h, "#fff3b8"); word(g, "NOTES", w / 2, 40, 40, "#6b5a4a");
  ["tried: 5 fixes", "failed: login", "need: you"].slice(0, +n).forEach((l, i) => word(g, l, w / 2, 105 + i * 66, 32, "#1d1a1f")); }, 0, .9, 0, NOTE, "0"); noteB.rotation.y = .5;

// ---------- meters: laps and the bill
const METER = grp(-1.55, 0, -2.0);
cyl(.06, .08, 1.0, M(0x8d86b8), 0, .5, 0, METER);
const meterB = board(1.0, .72, 360, 260, (g, w, h, s) => { const [laps, bill] = String(s).split("|"); card(g, w, h, "#1d1a1f"); word(g, "LAP " + laps, w / 2, 75, 66, "#8fdcff"); word(g, "$" + bill, w / 2, 180, 90, "#ff7b7b"); }, 0, 1.3, 0, METER, "1|0"); meterB.rotation.y = .35;
const COINS = Array.from({ length: 16 }, () => { const c = cyl(.09, .09, .03, M(0xffcf3f), 0, 0, 0, scene, true, 16); c.rotation.x = PI / 2; c.visible = false; return c; });
const FILES = Array.from({ length: 22 }, (_, i) => { const g = grp(); box(.3, .02, .38, M(0xfffdf4), 0, 0, 0, g); box(.2, .025, .05, M([0xff7a6a, 0x5b9bf0, 0x4fc08a][i % 3]), 0, .004, -.08, g, 0, false); box(.2, .025, .05, M(0x8b8fa0), 0, .004, .04, g, 0, false); g.visible = false; return g; });

// ---------- you
function person(x, z, shirt, ry = 0, parent = scene) { const g = grp(x, 0, z, parent); g.rotation.y = ry;
  [-.07, .07].forEach(a => cyl(.045, .045, .3, M(0x45506e), a, .15, 0, g));
  mesh(new THREE.CapsuleGeometry(.13, .2, 4, 12), M(shirt), 0, .48, 0, g);
  const head = grp(0, .82, 0, g); sph(.15, M(0xf2c29a), 0, 0, 0, head); const hair = sph(.158, M(0x4a3428), 0, .038, -.028, head); hair.scale.set(1, .85, .95);
  const eyes = [-.052, .052].map(a => sph(.019, BASIC(0x1d1a1f), a, 0, .146, head, false, 8));
  const mouth = mesh(new THREE.TorusGeometry(.036, .009, 6, 12, PI), BASIC(0x1d1a1f), 0, -.055, .14, head, false); mouth.rotation.z = PI;
  const arms = [-1, 1].map(s => { const sh = grp(s * .16, .6, 0, g); cyl(.032, .032, .26, M(shirt), 0, -.12, 0, sh); sph(.042, M(0xf2c29a), 0, -.26, 0, sh); sh.rotation.z = s * .12; return sh; });
  return { g, head, mouth, arms, eyes }; }
const YOU = grp(-1.7, 0, 2.75); YOU.rotation.y = .35;
const me = person(0, -.3, 0x6fd0a0, 0, YOU);
box(.9, .06, .46, M(0xd8a86a), 0, .46, .1, YOU, .01); [-.38, .38].forEach(x => cyl(.025, .025, .44, M(0x8b90a0), x, .22, .1, YOU));
const LID = grp(0, .5, .1, YOU); const lidP = grp(0, 0, .12, LID); box(.46, .3, .025, M(0x55607e), 0, .15, 0, lidP, .008);
textPlane("inya.tv", .3, .1, 0, .15, .015, lidP, "#fff6e4", "#c8372f", 120);
box(.46, .02, .24, M(0x55607e), 0, 0, 0, LID, .006);
const BUTTON = grp(.62, 0, .25, YOU); cyl(.17, .2, .4, M(0x8d86b8), 0, .2, 0, BUTTON); const btnCap = cyl(.13, .14, .1, M(0x38c172), 0, .45, 0, BUTTON); textPlane("APPROVE", .38, .1, 0, .24, .2, BUTTON, "#fff6e4", "#1d1a1f", 90);
const ZZZ = [0, 1, 2].map(() => textPlane("Z", .22, .22, 0, 0, 0, scene, "rgba(0,0,0,0)", "#ffffff", 420));
const MOON = grp(-3.6, 4.2, -5); sph(.55, BASIC(0xfff2b0), 0, 0, 0, MOON, false);
const SPARKS = Array.from({ length: 14 }, () => { const s = sph(.05, BASIC(0xffd84a), 0, 0, 0, scene, false, 8); s.visible = false; return s; });
const PROMPT = grp(0, 1.75, R); textPlane("\u201Cfix the bug\u201D", 1.2, .34, 0, 0, 0, PROMPT, "#fffdf4", "#1d1a1f", 66);

addOutlines();

// ---------- hero path: [time, turns]; 0 = front, .25 = test, .5 = checker, .75 = stop
const PATH = [[0, 0], [E.walks, 0], [E.walks + 1.2, -.09], [E.never, -.09], [E.again - .4, 0], [E.loop + .9, 1], [E.test - .3, 1], [E.test + .6, 1.19],
  [E.lock - .4, 1.19], [E.second + .3, 1.02], [E.checker - .2, 1.42], [E.have, 1.45], [E.writes - .2, 1.5], [E.laptop + 1.5, 3.5], [E.until - .2, 4.4],
  [E.tries + .4, 4.45], [E.no1, 4.3], [E.neverrun, 4.45], [E.stopway, 4.3], [E.money, 4.45], [E.breaks + 1, 5.45], [E.morning, 6], [E.limit - .3, 15],
  [E.five - .2, 15.75], [E.week - .2, 15.75], [E.few, 18], [E.approve, 19.5], [E.twist + 1, 20], [E.knows, 20.75], [END, 20.75]];
function turnsAt(t) { let i = 0; while (i < PATH.length - 2 && PATH[i + 1][0] <= t) i++; const [a, u] = PATH[i], [b, v] = PATH[i + 1];
  const k = seg(t, a, Math.max(b, a + .01)); return lerp(u, v, Math.abs(v - u) > 1.5 ? k : sm(0, 1, k)); }

// ---------- timeline
const _sky = new THREE.Color();
const nightAt = t => Math.max(bump(t, E.overnight - .3, E.caught, .8), bump(t, E.laptop - .2, E.limit - .5, 1.2));
function updateWorld(t) {
  const night = nightAt(t);
  _sky.copy(SKY).lerp(NIGHT, night * .85); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  hemi.intensity = 1.55 - night * .45; key.intensity = 1.45 - night * .5;
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);
  pop(MOON, t, E.overnight - .2, E.caught); if (t > E.laptop - .2 && t < E.limit) pop(MOON, t, E.laptop, E.limit - .6);

  // track appears with the loop
  pop(TRACK, t, E.again - .5);
  DASHES.forEach((d, i) => d.position.y = .02 + Math.max(0, Math.sin(t * 5 - i * PI / 6)) * .03);

  // hero
  const tn = turnsAt(t), a = tn * PI * 2, speed = (turnsAt(t + .05) - turnsAt(t - .05)) * 10;
  HERO.g.position.set(Math.sin(a) * R, .04 + Math.abs(Math.sin(t * 9)) * .02 * Math.min(1, Math.abs(speed) * 3) + Math.sin(t * 2.4) * .008, Math.cos(a) * R);
  const moving = clamp(Math.abs(speed) * 6);
  let face = 0; if (t > E.until && t < E.morning) face = PI * .1; if (t > E.knows) face = -.9;
  const tang = a + (speed < 0 ? -PI / 2 : PI / 2);
  HERO.g.rotation.y = Math.atan2(Math.sin(face) * (1 - moving) + Math.sin(tang) * moving, Math.cos(face) * (1 - moving) + Math.cos(tang) * moving);
  HERO.inner.rotation.z = Math.sin(t * 2) * .03;
  let mood = "smile";
  if (t > E.norun - .3 && t < E.again) mood = "o";
  if (t > E.changed - .4 && t < E.lock) mood = "sly";
  if (t > E.until && t < E.morning) mood = "worry";
  if (t >= E.morning && t < E.limit) mood = "dizzy";
  if (t > E.quits - .2 && t < E.asks) mood = "frown";
  HERO.face.set(mood);
  const tink = t > E.overnight + .6 && t < E.nothing;
  HERO.arms.forEach((m, i) => m.rotation.x = tink ? -2.0 + Math.sin(t * 14 + i * PI) * .3 : moving > .5 ? Math.sin(t * 9 + i * PI) * .6 : (t > E.done - .2 && t < E.walks && i ? -2.7 : Math.sin(t * 2 + i) * .08));
  if (t > E.asks - .2 && t < E.week) HERO.arms[1].rotation.x = -2.7 + Math.sin(t * 7) * .25;

  pop(PROMPT, t, -.3, E.once - .2); PROMPT.position.y = 1.75 + Math.sin(t * 2) * .05;

  // centre screen
  let s = "code";
  if (t > E.done - .1) s = "info|DONE!";
  if (t > E.norun - .1) s = "bad|ERROR";
  if (t > E.again - .2) s = "code";
  if (t > E.readerr - .1) s = "bad|ERROR";
  if (t > E.loop - .1) s = "code";
  if (t > E.third + .5) s = "info|DONE?";
  if (t > E.green1 - .1) s = "ok|PASS";
  if (t > E.nothing - .2) s = "bad|BROKEN";
  if (t > E.lock) s = "code";
  if (t > E.until) s = "bad|FAIL";
  if (t > E.five) s = "bad|STOP";
  if (t > E.asks) s = "info|HELP?";
  if (t > E.week) s = "ok|FIXED";
  if (t > E.twist) s = "code";
  if (t > E.knows) s = "info|OK?";
  SCREEN.set(s);

  // test gate
  pop(TEST, t, E.test - .3);
  let lamp = 0x8b8fa0;
  if (t > E.test && t < E.green1) lamp = 0xff4b4b;
  if (t >= E.green1) lamp = 0x38e070;
  if (t > E.lock && Math.abs(speed) > .05) lamp = Math.sin(t * 7) > 0 ? 0x38e070 : 0xffcf3f;
  if (t > E.until && t < E.week) lamp = 0xff4b4b;
  lampMat.color.setHex(lamp);
  LAMP.scale.setScalar(1 + bump(t, E.green1, E.green1 + 1.2, .15) * .6);
  paperB.set(t > E.changed && t < E.lock - .3 ? "hacked" : "real");
  pop(PAPER, t, E.test);
  PAPER.rotation.z = bump(t, E.changed - .2, E.changed + .8, .2) * Math.sin(t * 20) * .12;
  const cg = eOut(seg(t, E.lock, E.lock + .6)); CAGE.visible = t > E.lock - .05; CAGE.position.y = .95 + (1 - cg) * 1.8;
  pop(LOCK, t, E.lock + .5);

  // checker
  const chk = E.second - .2; pop(booth, t, chk); pop(CHECKER.g, t, chk + .2); if (CHECKER.g.visible) CHECKER.g.scale.multiplyScalar(1.15);
  const no = t > E.until && t < E.week;
  CHECKER.face.set(no ? "frown" : "smile");
  CHECKER.head.rotation.y = no ? Math.sin(t * 9) * .3 * bump(t, E.no1 - .2, E.neverrun, .2) : Math.sin(t * 1.3) * .2;
  CHECKER.arms[1].rotation.x = -1.4 + Math.sin(t * 5) * .15;
  VERDICT.set(no ? "no" : "ok"); pop(VERDICT, t, E.checker - .3);

  // meters, coins, files
  pop(METER, t, E.money - .4, E.writes2 - .3);
  const lapsN = t < E.morning ? Math.max(1, Math.floor((t - E.until) * .9)) : Math.floor(lerp(14, 340, eIn(seg(t, E.morning, E.files + 1))));
  const bill = t < E.money ? 0 : t < E.morning ? Math.floor((t - E.money) * 3) : Math.floor(lerp(30, 480, seg(t, E.morning, E.files + 1)));
  meterB.set(lapsN + "|" + (t > E.five ? 480 : bill));
  COINS.forEach((c, i) => { const on = (t > E.money - .1 && t < E.morning) || (t > E.bill - .2 && t < E.files); c.visible = on; if (!on) return;
    const u = (t * .9 + i / COINS.length) % 1; c.position.copy(vl(HERO.g.position.clone().add(V(0, 1, 0)), V(-1.55, 1.85, -2.0), u)).add(V(0, Math.sin(u * PI) * 1.1, 0)); c.rotation.z = t * 7 + i; });
  FILES.forEach((f, i) => { const at = (i < 3 ? E.breaks + i * .2 : E.files - .5 + (i - 3) * .09); const u = seg(t, at, at + 1.1); f.visible = t > at && t < E.week - .4; if (!f.visible) return;
    const an = hash(i) * 6.28, rr = .5 + hash(i + 9) * 2.6; f.position.set(Math.sin(an) * rr * u, lerp(1.0, .06 + i * .004, u) + Math.sin(u * PI) * (1 + hash(i + 3)), Math.cos(an) * rr * u); f.rotation.set(Math.sin(u * 9 + i) * (1 - u), an + u * 4, Math.cos(u * 7) * (1 - u)); });

  // stop gate
  pop(STOP, t, E.limit - .3);
  const down = eOut(seg(t, E.five + 1.2, E.five + 1.8)) * (1 - sm(E.week - .3, E.week + .3, t)) + sm(E.knows, E.knows + .6, t);
  BOOM.rotation.z = lerp(1.35, 0, clamp(down));
  COUNT.set(t < E.five ? "5" : String(Math.max(0, 5 - Math.floor((t - E.five) * 3.4))));
  if (t > E.week) COUNT.set("5");
  pop(NOTE, t, E.writes2 - .3);
  noteB.set(String([E.writes2, E.writes2 + .9, E.asks].filter(x => t > x).length));

  // you
  const asleep = (t > E.laptop + .9 && t < E.limit - .5);
  const tired = t > E.skim && t < E.twist;
  me.head.rotation.x = asleep ? .5 : tired ? .2 : 0;
  me.head.rotation.y = t > E.weeks - .2 ? -.5 * sm(E.weeks - .2, E.weeks + .4, t) : Math.sin(t * .8) * .12;
  me.eyes.forEach(e => e.scale.y = asleep || (t > E.weeks) ? .2 : tired ? .45 : (Math.sin(t * 1.7) > .985 ? .2 : 1));
  const press = t > E.approve - .3 && t < E.twist ? Math.max(0, Math.sin((t - E.approve) * 7)) : 0;
  me.arms[0].rotation.x = asleep ? -.2 : -1.1 + Math.sin(t * 8) * .12;
  me.arms[1].rotation.x = asleep ? -.2 : press ? -1.9 + press * .6 : -1.1 + Math.sin(t * 8 + PI) * .12;
  me.arms[1].rotation.y = press ? .7 : 0;
  lidP.rotation.x = lerp(-.25, -PI / 2, asleep ? sm(E.laptop, E.laptop + .6, t) : 0);
  pop(BUTTON, t, E.approve - .6); btnCap.position.y = .45 - press * .05;
  ZZZ.forEach((z, i) => { z.visible = asleep && t < E.morning + 2; const u = (t * .5 + i / 3) % 1; z.position.set(-1.7 + u * .5, 1.2 + u * .9, 2.6); z.scale.setScalar(.3 + u * .5); });

  // celebration sparks on the named parts
  const hits = [[E.loop, HERO.g.position], [E.nametest, V(R, 1.8, 0)], [E.checker, V(0, 1.3, -2.6)], [E.stopc, V(-R, 1.2, 0)]];
  SPARKS.forEach(s2 => s2.visible = false);
  hits.forEach(([at, p]) => { const u = seg(t, at, at + .8); if (u <= 0 || u >= 1) return; SPARKS.forEach((s2, i) => { const an = i / SPARKS.length * 6.28; s2.visible = true; s2.position.set(p.x + Math.cos(an) * u * .9, p.y + .5 + Math.sin(an) * u * .9, p.z + .2); s2.scale.setScalar(1 - u); }); });
}

// ---------- camera (one continuous move)
const orbit = (c, at, r = .35) => t => V(c[0] + Math.sin((t - at) * .5) * r, c[1], c[2]);
const push = (a, b, t0, t1) => t => vl(V(...a), V(...b), ease(seg(t, t0, t1)));
const heroAt = (off, f) => t => { const p = HERO.g.position; return V(p.x + off[0], off[1], p.z + off[2]); };
const heroL = y => t => V(HERO.g.position.x, y, HERO.g.position.z);
const chase = (rad, y, lag) => t => { const a = (turnsAt(t) - lag) * PI * 2; return V(Math.sin(a) * rad, y, Math.cos(a) * rad); };
const KF = [
  { t: 0, p: push([1.9, 3.4, 8.0], [.5, 1.7, 5.0], 0, 2.6), l: push([0, .9, .5], [0, .9, 1.7], 0, 2.6), f: 36, g: .01 },
  { t: E.once - .3, p: V(-1.5, 2.3, 4.4), l: V(0, .75, .4), f: 36, g: 1.0 },
  { t: E.done - .2, p: V(.2, 2.2, 6.2), l: V(-.4, .8, .8), f: 36, g: .8 },
  { t: E.norun - .3, p: V(.1, 2.2, 5.6), l: V(-.85, .8, .9), f: 36, g: .9 },
  { t: E.never - .2, p: V(-.6, 2.3, 5.9), l: V(-.9, .7, 1.1), f: 36, g: 1.0 },
  { t: E.again - .4, p: V(.2, 6.4, 7.0), l: V(0, .1, .3), f: 40, g: 1.3 },
  { t: E.readerr - .2, p: chase(4.8, 2.6, -.09), l: heroL(.55), f: 38, g: .9 },
  { t: E.loop - .2, p: V(-1.6, 7.4, 6.4), l: V(0, 0, .2), f: 40, g: 1.0 },
  { t: E.third - .3, p: V(-.6, 2.4, 5.8), l: V(.45, .7, .5), f: 37, g: 1.0 },
  { t: E.test - .3, p: V(4.6, 2.5, 3.6), l: V(1.9, .9, 0), f: 36, g: 1.0 },
  { t: E.green1 - .3, p: push([3.6, 2.4, 2.7], [3.0, 2.2, 2.2], E.green1, E.nametest), l: V(2.0, 1.45, 0), f: 34, g: .8 },
  { t: E.nametest - .1, p: V(4.4, 3.6, 4.6), l: V(1.6, .8, 0), f: 38, g: .9 },
  { t: E.trust - .2, p: V(.4, 2.2, 3.8), l: V(2.2, 1.2, 0), f: 36, g: .9 },
  { t: E.mistake - .1, p: V(5.0, 2.2, 3.4), l: V(1.9, .85, .45), f: 34, g: .5 },
  { t: E.overnight - .2, p: V(4.6, 3.6, 5.4), l: V(1.8, 1.0, 0), f: 40, g: 1.0 },
  { t: E.changed - .3, p: push([5.5, 2.3, 4.0], [5.1, 2.1, 3.5], E.changed, E.nothing), l: V(2.65, .9, .25), f: 37, g: .9 },
  { t: E.nothing - .3, p: V(.8, 2.6, 4.4), l: V(.4, .8, .1), f: 36, g: 1.0 },
  { t: E.caught - .3, p: orbit([4.2, 4.8, 6.6], E.caught, .8), l: V(.6, .5, 0), f: 40, g: 1.3 },
  { t: E.proof - .2, p: V(3.3, 2.7, 3.4), l: V(2.1, 1.35, 0), f: 34, g: 1.0 },
  { t: E.lock - .3, p: V(4.5, 1.9, 2.8), l: V(2.75, 1.0, .1), f: 34, g: .9 },
  { t: E.second - .3, p: V(1.0, 3.2, 2.9), l: V(0, .85, -2.4), f: 38, g: 1.3 },
  { t: E.never2 - .3, p: V(-1.9, 2.4, 1.0), l: V(0, .85, -2.3), f: 38, g: 1.0 },
  { t: E.checker - .3, p: V(.9, 2.0, .9), l: V(.1, .9, -2.6), f: 40, g: .9 },
  { t: E.have - .3, p: V(0, 7.6, 7.8), l: V(0, .1, 0), f: 42, g: 1.3 },
  { t: E.writes - .2, p: chase(5.0, 2.5, -.09), l: heroL(.6), f: 40, g: 1.0 },
  { t: E.laptop - .3, p: V(-.6, 2.1, 5.8), l: V(-1.6, .75, 2.5), f: 34, g: 1.3 },
  { t: E.until - .3, p: V(1.6, 3.4, 1.6), l: V(.5, .7, -1.9), f: 40, g: 1.1 },
  { t: E.no1 - .3, p: V(1.5, 2.1, .6), l: V(.35, .85, -2.3), f: 40, g: .8 },
  { t: E.neverrun - .2, p: push([.6, 6.6, 6.6], [.2, 5.4, 5.2], E.neverrun, E.money), l: V(0, .2, -.2), f: 40, g: 1.0 },
  { t: E.money - .3, p: V(.6, 2.9, 2.6), l: V(-1.3, 1.0, -1.9), f: 40, g: 1.0 },
  { t: E.breaks - .3, p: V(2.4, 3.6, 4.6), l: V(0, .6, 0), f: 38, g: 1.0 },
  { t: E.morning - .3, p: orbit([0, 8.2, 7.4], E.morning, 2.2), l: V(0, 0, 0), f: 42, g: 1.3 },
  { t: E.bill - .3, p: V(-.4, 2.3, 2.4), l: V(-1.55, 1.15, -2.0), f: 38, g: 1.0 },
  { t: E.files - .3, p: V(1.6, 5.4, 5.6), l: V(0, .2, 0), f: 42, g: 1.1 },
  { t: E.limit - .4, p: V(.4, 3.0, 3.6), l: V(-2.2, .9, .1), f: 38, g: 1.2 },
  { t: E.five - .2, p: push([-.3, 2.0, 2.9], [-.8, 1.8, 2.5], E.five, E.five + 2), l: V(-2.35, 1.15, 0), f: 36, g: .8 },
  { t: E.quits - .2, p: V(-.1, 2.5, 3.4), l: V(-2.1, .7, .2), f: 36, g: 1.0 },
  { t: E.writes2 - .3, p: V(-1.3, 1.9, 3.5), l: V(-2.6, .9, .65), f: 32, g: .9 },
  { t: E.asks - .2, p: V(-.6, 1.6, 3.6), l: V(-2.2, .85, .2), f: 34, g: .8 },
  { t: E.stopc - .2, p: V(.8, 4.4, 6.0), l: V(-1.1, .6, 0), f: 40, g: 1.1 },
  { t: E.week - .3, p: orbit([0, 6.8, 8.0], E.week, 1.6), l: V(0, .2, .2), f: 42, g: 1.2 },
  { t: E.lunch - .3, p: V(-4.0, 2.2, 5.2), l: V(-1.4, .6, 1.8), f: 38, g: 1.1 },
  { t: E.month - .3, p: chase(5.0, 2.7, -.1), l: heroL(.6), f: 40, g: 1.0 },
  { t: E.few - .3, p: V(-.5, 2.0, 5.6), l: V(-1.6, .75, 2.6), f: 32, g: 1.2 },
  { t: E.approve - .4, p: V(-1.0, 1.55, 4.9), l: V(-1.45, .65, 2.8), f: 34, g: .9 },
  { t: E.twist - .2, p: push([3.2, 5.4, 9.0], [2.4, 4.6, 8.0], E.twist, E.better), l: V(-.3, .4, .6), f: 40, g: 1.3 },
  { t: E.better - .2, p: V(-3.4, 2.0, 5.2), l: V(-1.65, .8, 2.6), f: 32, g: 1.2 },
  { t: E.surrender - .4, p: push([-1.4, 1.5, 4.9], [-1.55, 1.3, 4.3], E.surrender, E.knows), l: V(-1.7, .8, 2.5), f: 30, g: 1.1 },
  { t: E.knows - .3, p: V(.9, 2.2, 3.6), l: V(-1.9, .8, 0), f: 36, g: 1.2 },
  { t: E.weeks - .3, p: V(.4, 1.9, 6.0), l: V(-1.7, .75, 2.6), f: 34, g: 1.0 },
  { t: E.ifone - .2, p: push([1.9, 3.4, 8.2], [.5, 1.8, 5.4], E.ifone, E.giveloop), l: V(0, .9, 1.5), f: 36, g: 1.2 },
  { t: E.giveloop - .2, p: push([2.0, 5.0, 8.4], [3.0, 9.2, 11.6], E.giveloop, END), l: V(-.3, .2, .4), f: 42, g: 1.5 },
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
const list = (title, rows) => `<div class="card"><h4>${title}</h4>${rows.map(r => `<div class="row on"><span class="tk">\u2713</span>${r}</div>`).join("")}</div>`;
const TOP = FX(540, 395), LOW = FX(540, 1305);

O(tag("ONE PROMPT"), .1, E.agent - .1, TOP);
O(mk("AN AGENT?", "green"), E.agent, E.once - .1, TOP);
O(tag("WRITES IT ONCE"), E.once, E.done - .1, TOP);
O(lab("\u201CDONE!\u201D", "yel big"), E.done, E.norun - .2, TOP);
O(mx("DOESN'T EVEN RUN", "red wide"), E.norun - .1, E.never - .1, TOP);
O(tag("IT NEVER CHECKED"), E.never, E.sounded - .1, TOP);
O(lab("JUST SOUNDED RIGHT", "cyan wide"), E.sounded, E.again - .2, TOP);
O(lab("TRY AGAIN", "yel"), E.again, E.readerr - .1, TOP);
O(lab("READ THE ERROR", "cyan wide"), E.readerr, E.loop - .2, TOP);
O(name("THAT'S THE", "LOOP"), E.loop, E.third - .2, TOP);
O(tag("\u23E9 TRY THREE"), E.third, E.itself - .2, TOP);
O(mx("IT GRADES ITSELF", "red wide"), E.itself - .1, E.test - .1, TOP);
O(lab("DONE = GREEN", "green wide"), E.green1 - .6, E.nametest - .1, TOP);
O(name("THAT'S THE", "TEST"), E.nametest, E.trust - .1, TOP);
O(mk("LOOKS GREAT", "green"), E.trust, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.overnight - .15, FX(540, 450), { slam: 1, rot: -7 });
O(tag("\u23E9 OVERNIGHT"), E.overnight, E.changed - .2, TOP);
O(mx("IT CHANGED THE TEST", "red wide"), E.changed, E.nothing - .2, TOP);
O(lab("ALL PASS. NOTHING WORKS.", "red wide"), E.nothing - .1, E.caught - .2, TOP);
O(badge("CAUGHT DOING IT", "AI MODELS IN TRAINING \u00B7 OPENAI, 2025"), E.caught, E.proof - .2, TOP);
O(lab("GREEN \u2260 PROOF", "yel big"), E.proof - .1, E.lock - .15, TOP);
O(mk("LOCK THE TEST", "green wide"), E.lock, E.second - .2, TOP);
O(lab("A SECOND AGENT", "cyan wide"), E.second, E.never2 - .15, TOP);
O(mx("WRITER NEVER GRADES", "red wide"), E.never2, E.checker - .15, TOP);
O(name("THAT'S THE", "CHECKER"), E.checker - .05, E.have - .15, TOP);
O(list("NOW YOU HAVE IT ALL", ["writes", "tests", "gets checked"]), E.have, E.laptop - .15, FX(540, 450));
O(tag("\u23E9 BEDTIME"), E.laptop, E.until - .15, TOP);
O(lab("UNTIL\u2026", "yel big"), E.until, E.tries - .1, TOP);
O(mx("TRY. NO.", "red wide"), E.tries, E.neverrun - .15, TOP);
O(stamp("NEVER"), E.neverrun, E.neverrun + .65, FX(540, 450), { slam: 1, rot: 7 });
O(lab("LOOP WITH NO STOP", "red wide"), E.neverrun + .75, E.money - .1, TOP);
O(lab("COSTS MONEY", "yel wide"), E.money, E.breaks - .1, TOP);
O(lab("BREAKS THINGS", "red wide"), E.breaks, E.morning - .1, TOP);
O(tag("\u23E9 BY MORNING"), E.morning, E.hundreds - .1, TOP);
O(lab("HUNDREDS OF LAPS", "cyan wide"), E.hundreds, E.bill - .15, TOP);
O(lab("HUGE BILL", "red wide"), E.bill, E.files - .2, TOP);
O(mx("FILES YOU NEVER ASKED FOR", "red wide"), E.files - .1, E.limit - .2, TOP);
O(lab("LIMIT IT", "yel big"), E.limit - .7, E.five - .1, TOP);
O(badge("5 TRIES", "THEN STOP. NO MATTER WHAT."), E.five, E.quits - .2, FX(330, 980));
O(mx("BUT IT JUST QUITS", "red wide"), E.quits - .1, E.writes2 - .2, TOP);
O(lab("WRITE IT DOWN", "cyan wide"), E.writes2, E.asks - .15, TOP);
O(mk("ASK YOU", "green wide"), E.asks - .35, E.stopc + .15, TOP);
O(name("THAT'S THE", "STOP CONDITION"), E.stopc + .25, E.week - .1, TOP);
O(tag("\u23E9 ONE WEEK"), E.week, E.lunch - .15, TOP);
O(mk("SMALL BUGS", "green wide"), E.lunch - 1.0, E.month - .1, TOP);
O(tag("\u23E9 ONE MONTH"), E.month, E.few - .2, TOP);
O(lab("A FEW", "cyan wide"), E.few - .5, E.skim - .1, TOP);
O(lab("THEN SKIM", "yel"), E.skim, E.approve - .3, TOP);
O(lab("APPROVE. APPROVE.", "green wide"), E.approve - .2, E.twist - .15, TOP);
O(tag("THE TWIST"), E.twist, E.better - .15, TOP);
O(mx("NOT A BETTER ENGINEER", "red wide"), E.better, E.thinking - .2, TOP);
O(lab("JUST EASIER TO STOP THINKING", "yel wide"), E.thinking - .1, E.surrender - .4, TOP);
O(badge("COGNITIVE SURRENDER", "TAKING THE ANSWER WITHOUT JUDGING IT"), E.surrender - .2, E.knows - .15, TOP);
O(mk("IT STOPS AND ASKS", "green wide"), E.knows, E.weeks - 1.0, TOP);
O(mx("YOU STOPPED READING", "red wide"), E.weeks - .9, E.ifone + .2, TOP);
O(tag("ONE PROMPT"), E.ifone + .3, E.giveloop - .1, TOP);
O(name("YOU ARE THE LAST", "STOP CONDITION"), E.last - .2, E.end + 1, TOP);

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
const FLASHES = [[E.mistake, .35], [E.until, .3], [E.neverrun, .4]];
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
