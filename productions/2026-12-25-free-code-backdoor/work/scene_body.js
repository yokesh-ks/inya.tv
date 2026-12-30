// ================= FREE CODE: one tower, one tiny block, one person =================
const END = E.end;
const SKY = new THREE.Color(0xcfe9f4), NIGHT = new THREE.Color(0x3b3f6e), DANGER = new THREE.Color(0xf2b8ae);
scene.fog = new THREE.Fog(SKY.getHex(), 22, 55);
const hemi = new THREE.HemisphereLight(0xffffff, 0x9a90a8, 1.3); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff6e6, 1.25); key.position.set(-3, 7, 5); scene.add(key);

const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, ol = true, s = 18) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, parent, ol);
const flat = (w, d, color, x, y, z, parent = scene) => { const m = mesh(new THREE.PlaneGeometry(w, d), M(color), x, y, z, parent, false); m.rotation.x = -PI / 2; return m; };
const pop = (g, t, at, out) => { let s = backOut(seg(t, at, at + .4)); if (out !== undefined) s *= 1 - sm(out, out + .3, t); g.visible = s > .001; g.scale.setScalar(Math.max(s, .001)); };
function textPlane(txt, w, h, x, y, z, parent = scene, bg = "#2e3a5c", fg = "#ffffff", px = 64) {
  const tex = ctex(512, Math.round(512 * h / w), (g, cw, ch) => { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, cw, ch, 24); g.fill(); g.fillStyle = fg; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, cw / 2, ch / 2 + 4); });
  return mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
}
function board(w, h, cw, ch, draw, x, y, z, parent, init) {
  const tex = ctex(cw, ch, (g, a, b, s = init) => draw(g, a, b, s));
  const m = mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
  let last = String(init); m.set = s => { if (String(s) !== last) { last = String(s); redraw(tex, s); } }; return m;
}
const card = (g, w, h, fill) => { g.clearRect(0, 0, w, h); g.fillStyle = fill; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 24); g.fill(); g.strokeStyle = "#1d1a1f"; g.lineWidth = 9; g.stroke(); };
const word = (g, s, x, y, px, c) => { g.fillStyle = c; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

// ---------- floor, hills, clouds, plaza
flat(80, 80, 0xb9b3d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc5c0df, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });
const plaza = mesh(new THREE.CircleGeometry(3.3, 60), M(0xe9e4d8), 0, .012, 0, scene, false); plaza.rotation.x = -PI / 2;

// ---------- people
function person(shirt, parent = scene, hairCol = 0x4a3428) { const g = grp(0, 0, 0, parent);
  [-.07, .07].forEach(a => cyl(.045, .045, .3, M(0x45506e), a, .15, 0, g));
  mesh(new THREE.CapsuleGeometry(.13, .2, 4, 12), M(shirt), 0, .48, 0, g);
  const head = grp(0, .82, 0, g); sph(.15, M(0xf2c29a), 0, 0, 0, head); const hair = sph(.158, M(hairCol), 0, .038, -.028, head); hair.scale.set(1, .85, .95);
  const eyes = [-.052, .052].map(a => sph(.019, BASIC(0x1d1a1f), a, 0, .146, head, false, 8));
  const smile = mesh(new THREE.TorusGeometry(.04, .009, 6, 12, PI), BASIC(0x1d1a1f), 0, -.05, .14, head, false); smile.rotation.z = PI;
  const frown = mesh(new THREE.TorusGeometry(.036, .009, 6, 12, PI), BASIC(0x1d1a1f), 0, -.085, .14, head, false);
  const brows = [-1, 1].map(s => { const b = box(.07, .016, .012, BASIC(0x1d1a1f), s * .055, .048, .147, head, 0, false); b.rotation.z = s * .45; return b; });
  const arms = [-1, 1].map(s => { const sh = grp(s * .16, .6, 0, g); cyl(.032, .032, .26, M(shirt), 0, -.12, 0, sh); sph(.042, M(0xf2c29a), 0, -.26, 0, sh); sh.rotation.z = s * .12; return sh; });
  const face = mood => { smile.visible = mood === "smile" || mood === "sly"; frown.visible = mood === "sad"; brows.forEach(b => b.visible = mood === "sly"); };
  face("smile"); return { g, head, arms, eyes, face }; }

// ---------- the tower on one tiny block
const TOWER = grp(0, 0, -.35);
const CARRY = grp(0, 0, 0, TOWER);          // block + tower, sways together
const BLOCK = grp(0, 1.36, 0, CARRY);
box(.56, .24, .46, M(0xffcf3f), 0, 0, 0, BLOCK, .04);
textPlane("XZ", .26, .15, -.12, 0, .233, BLOCK, "#fff6e4", "#1d1a1f", 190);
const DOOR = grp(.15, -.015, .236, BLOCK);
box(.16, .2, .012, BASIC(0xff3b3b), 0, 0, 0, DOOR, 0, false);
const doorLeaf = grp(-.075, 0, .012, DOOR); box(.15, .19, .016, M(0x3b2a3a), .075, 0, 0, doorLeaf, 0); sph(.014, M(0xffcf3f), .12, 0, .014, doorLeaf, false);
const FLOORS = [[1.25, .4, 0x6fb1f5, 1.68], [1.05, .4, 0xff8f7a, 2.08], [1.15, .4, 0x6fd0a0, 2.48], [.85, .36, 0xb99cf0, 2.86]].map(([w, h, c, y]) => { const g = grp(0, y, 0, CARRY);
  box(w, h, .6, M(c), 0, 0, 0, g, .05); for (let x = -w / 2 + .18; x < w / 2 - .1; x += .24) box(.13, .16, .02, M(0xfff6e4), x, 0, .31, g, 0, false); return g; });
const APP = textPlane("YOUR APP", .7, .17, 0, 3.17, .05, CARRY, "#fffdf4", "#1d1a1f", 96);

// the one person holding it up
const KEEP = grp(0, 0, -.02, TOWER); KEEP.scale.setScalar(1.18);
const keeper = person(0x8d90a8, KEEP, 0x7a6a5a); keeper.arms.forEach(a => a.visible = false);
const HOLD = [-1, 1].map(s => { const g = grp(0, 0, 0, KEEP); limb(V(s * .14, .6, 0), V(s * .25, .8, .06), .04, .035, M(0x8d90a8), g); limb(V(s * .25, .8, .06), V(s * .2, 1.03, .03), .035, .03, M(0xf2c29a), g); sph(.048, M(0xf2c29a), s * .2, 1.04, .03, g); return g; });
const SWEAT = Array.from({ length: 3 }, () => sph(.028, M(0x8fdcff), 0, 0, 0, scene, true, 8));
const CAL = board(.55, .5, 220, 200, (g, w, h) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#c8372f"; g.fillRect(14, 14, w - 28, 50); word(g, "JUNE", w / 2, 40, 34, "#fff"); word(g, "2022", w / 2, 130, 76, "#1d1a1f"); }, -.9, 1.7, .25, scene, "");
const ZERO = board(.5, .5, 200, 200, (g, w, h) => { card(g, w, h, "#38c172"); word(g, "$0", w / 2, h / 2 + 6, 110, "#fff"); }, .9, 1.15, .4, scene, "");

// ---------- strangers who push, and the helper
const bubble = (txt, x, y, z, col = "#1d1a1f") => { const g = grp(x, y, z); board(.82, .34, 360, 150, (c, w, h) => { card(c, w, h, "#fffdf4"); word(c, txt, w / 2, h / 2 + 4, Math.min(54, Math.round(480 / txt.length)), col); }, 0, 0, 0, g, ""); const tail = mesh(new THREE.ConeGeometry(.07, .14, 3), M(0xfffdf4), 0, -.22, 0, g); tail.rotation.z = PI; return g; };
const STRANGERS = [[-1.25, .55, 0x6c6a78], [-.9, 1.15, 0x55536a], [1.2, 1.05, 0x6c6a78]].map(([x, z, c]) => { const o = grp(x, 0, z); const p = person(c, o, 0x2b2733); p.face("sly"); o.rotation.y = -x * .35; return { o, p }; });
const PUSH = [["HURRY UP!", -.8, 1.5, .7], ["GET HELP!", -.45, 1.02, 1.3], ["TOO SLOW!", .82, 1.42, 1.15]].map(([s, x, y, z]) => bubble(s, x, y, z, "#a8261c"));
const HELP = grp(.95, 0, .45); const HELPIN = grp(0, 0, 0, HELP); HELPIN.scale.setScalar(1.18);
const helper = person(0xffa23f, HELPIN, 0x2b2733);
const HI = bubble("LET ME HELP!", .82, 1.5, .5, "#14663a");
const TICKS = Array.from({ length: 6 }, (_, i) => board(.22, .22, 96, 96, (g, w, h) => { card(g, w, h, "#38c172"); word(g, "\u2713", w / 2, h / 2 + 5, 66, "#fff"); }, .62 + (i % 2) * .5, 1.35 + Math.floor(i / 2) * .28, .4, scene, ""));
const KEY = grp(); mesh(new THREE.TorusGeometry(.09, .032, 10, 24), M(0xffcf3f), 0, 0, 0, KEY); box(.2, .045, .045, M(0xffcf3f), .18, 0, 0, KEY); box(.035, .08, .045, M(0xffcf3f), .24, -.05, 0, KEY);

// ---------- servers the hidden door reaches
const SERVERS = grp(1.15, 0, -.55);
const LEDS = [];
[0, 1, 2, 3].forEach(i => { box(.55, .26, .42, M(0x55607e), 0, .15 + i * .28, 0, SERVERS, .03); LEDS.push(sph(.028, new THREE.MeshBasicMaterial({ color: 0x38e070 }), -.17, .15 + i * .28, .22, SERVERS, false, 8)); });
textPlane("SERVERS", .5, .13, 0, 1.3, .1, SERVERS, "#fffdf4", "#1d1a1f", 100);
const WIRE = Array.from({ length: 14 }, (_, i) => { const u = i / 13; const d = sph(.033, BASIC(0xff3b3b), lerp(.18, 1.0, u), lerp(1.33, .75, u) + Math.sin(u * PI) * .25, lerp(-.1, -.3, u), scene, false, 8); return d; });

// ---------- the code you read, and the download
const PAGE = grp(-.64, 0, .95);
board(.72, .9, 288, 360, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "CODE", w / 2, 46, 48, "#6b5a4a"); for (let i = 0; i < 6; i++) { g.fillStyle = "#d8f6e2"; g.fillRect(24, 84 + i * 42, w - 48, 32); word(g, "\u2713 looks fine", w / 2, 101 + i * 42, 24, "#14663a"); } }, 0, .75, 0, PAGE, "");
const DL = grp(.62, 0, 1.0);
box(.62, .42, .45, M(0xd8a86a), 0, .22, 0, DL, .03); textPlane("DOWNLOAD", .54, .13, 0, .22, .23, DL, "#fffdf4", "#1d1a1f", 88);
const LID = grp(0, .43, -.22, DL); box(.66, .07, .47, M(0xb98a52), 0, .035, .235, LID, .02);
const BUG = grp(0, .42, 0, DL); sph(.14, M(0xd83b46), 0, .05, 0, BUG); [-.05, .05].forEach(x => { sph(.035, M(0xffffff), x, .09, .125, BUG, false); sph(.017, BASIC(0x1d1a1f), x, .09, .158, BUG, false); });
[-1, 1].forEach(s => { limb(V(s * .08, .16, 0), V(s * .14, .28, 0), .012, .008, M(0x1d1a1f), BUG, false); limb(V(s * .11, 0, .05), V(s * .22, -.06, .09), .014, .01, M(0x1d1a1f), BUG, false); });

// ---------- tests and releases, then the engineer with a stopwatch
const LAMPS = grp(-.95, 0, .75); box(.8, .28, .25, M(0x55607e), 0, .55, 0, LAMPS, .04); cyl(.03, .04, .45, M(0x8b90a0), 0, .22, 0, LAMPS);
const lamps = [-.24, 0, .24].map(x => sph(.085, new THREE.MeshBasicMaterial({ color: 0x38e070 }), x, .55, .14, LAMPS));
textPlane("TESTS", .42, .12, 0, .8, 0, LAMPS, "#fffdf4", "#1d1a1f", 100);
const PARCELS = Array.from({ length: 3 }, (_, i) => { const g = grp(); box(.24, .2, .24, M(0xd8a86a), 0, 0, 0, g, .02); box(.05, .205, .245, M(0xfff6e4), 0, 0, 0, g, 0, false); g.userData.i = i; return g; });
const ENG = grp(-.72, 0, 1.15); const ENGIN = grp(0, 0, 0, ENG); ENGIN.scale.setScalar(1.18); ENG.rotation.y = .3;
const eng = person(0x4f8ef0, ENGIN, 0x6a3f2a);
const DESK = grp(0, 0, .28, ENG); box(.62, .06, .34, M(0xd8a86a), 0, .44, 0, DESK, .01); [-.26, .26].forEach(x => cyl(.022, .022, .42, M(0x8b90a0), x, .21, 0, DESK));
const lid = grp(0, .48, .1, DESK); box(.34, .23, .022, M(0x55607e), 0, .11, 0, lid, .006); textPlane("inya.tv", .24, .08, 0, .11, .014, lid, "#fff6e4", "#c8372f", 130);
const WATCH = board(.6, .41, 320, 220, (g, w, h, s) => { card(g, w, h, "#1d1a1f"); word(g, "LOGIN TIME", w / 2, 52, 36, "#c9c6d8"); word(g, s, w / 2, 142, 92, s === "0.3 s" ? "#86ea7c" : "#ff7b7b"); }, -.98, 1.7, .8, scene, "0.3 s");
const MAG = grp(); mesh(new THREE.TorusGeometry(.22, .035, 10, 30), M(0xffcf3f), 0, 0, 0, MAG); const handle = cyl(.035, .035, .26, M(0x8d5a3a), .22, -.22, 0, MAG); handle.rotation.z = PI / 4;
const BELL = grp(-1.0, 1.85, .4); const bellIn = grp(0, 0, 0, BELL); cyl(.07, .2, .27, M(0xffcf3f), 0, 0, 0, bellIn); sph(.072, M(0xffcf3f), 0, .14, 0, bellIn); sph(.05, M(0x8d5a3a), 0, -.17, 0, bellIn);
const RINGS = [0, 1, 2].map(() => mesh(new THREE.TorusGeometry(.26, .012, 6, 30), BASIC(0xff4b4b), -1.0, 1.85, .38, scene, false));

// ---------- the three fixes
const LIST = grp(-1.0, 1.45, .7);
const listB = board(.64, .8,320, 400, (g, w, h, n) => { card(g, w, h, "#fffdf4"); word(g, "FREE CODE", w / 2, 48, 40, "#1d1a1f"); word(g, "WE USE", w / 2, 92, 40, "#1d1a1f");
  ["xz", "web server", "image tool", "date picker", "logger"].forEach((l, i) => { if (i >= +n) return; const y = 150 + i * 48; word(g, "\u2713", 52, y, 38, "#1f8a4c"); word(g, l, w / 2 + 20, y, 34, "#6b5a4a"); }); }, 0, 0, 0, LIST, "0");
const WAIT = grp(.82, 0, .85);
box(.6, .1, .4, M(0x8d86b8), 0, .42, 0, WAIT, .02); cyl(.05, .07, .4, M(0x8d86b8), 0, .2, 0, WAIT); textPlane("WAIT", .4, .14, 0, .25, .22, WAIT, "#fffdf4", "#1d1a1f", 120);
const NEWBOX = grp(0, .65, 0, WAIT); box(.36, .34, .34, M(0x6fb1f5), 0, 0, 0, NEWBOX, .04); textPlane("NEW", .28, .14, 0, 0, .175, NEWBOX, "#fff6e4", "#c8372f", 150);
const LIVE = grp(.9, 1.55, .6); board(.66, .34, 264, 136, (g, w, h) => { card(g, w, h, "#38c172"); word(g, "\u25CF LIVE", w / 2, h / 2 + 4, 58, "#fff"); }, 0, 0, 0, LIVE, "");
const COINS = Array.from({ length: 16 }, () => { const c = cyl(.075, .075, .03, M(0xffcf3f), 0, 0, 0, scene); c.visible = false; return c; });
const JAR = grp(-.55, 0, .55); cyl(.17, .14, .3, M(0x8fdcff, { transparent: true, opacity: .75 }), 0, .15, 0, JAR); textPlane("THANKS", .3, .09, 0, .15, .18, JAR, "#fffdf4", "#1d1a1f", 100);
const PALS = [[-.62, .1, 0x6fd0a0], [.62, .1, 0xff8f7a], [-.42, -.75, 0xb99cf0], [.42, -.75, 0x6fb1f5]].map(([x, z, c]) => { const o = grp(x, 0, z - .25); const p = person(c, o); p.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 2.7; });
  const strut = limb(V(0, .9, 0), V(-x * .65, 1.3, -z * .5), .022, .022, M(0x8d5a3a), o); return { o, p, strut }; });

// ---------- somewhere else: another tiny block nobody is watching
const FAR = grp(-2.2, 0, -2.2);
box(.34, .5, .34, M(0x8d86b8), 0, .25, 0, FAR, .02); box(.4, .18, .34, M(0xffcf3f), 0, .59, 0, FAR, .03);
[[1.0, .34, 0xff8f7a, .85], [.8, .34, 0x6fd0a0, 1.19], [.95, .34, 0x6fb1f5, 1.53]].forEach(([w, h, c, y]) => box(w, h, .45, M(c), 0, y, 0, FAR, .04));
const WHO = bubble("CHECKED?", -2.2, 2.15, -2.2, "#a8261c"); WHO.children.forEach(c => c.scale.setScalar(1.5));

const SPARKS = Array.from({ length: 14 }, () => { const s = sph(.05, BASIC(0xffd84a), 0, 0, 0, scene, false, 8); s.visible = false; return s; });

addOutlines();

// ---------- timeline
const _sky = new THREE.Color();
function updateWorld(t) {
  const night = bump(t, E.y2022 - .2, E.strangers, .7) * .3;
  const danger = Math.max(bump(t, E.backdoor - .2, E.anyone - .2, .5) * .75, bump(t, E.mistake, E.mistake + 1.3, .2));
  _sky.copy(SKY).lerp(NIGHT, night).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  // tower sway: wobblier when pushed, steady once others help
  const stress = bump(t, E.strangers, E.helper, .4) + bump(t, E.backdoor, E.anyone, .4) * .6;
  const calm = sm(E.money, E.nobody + .4, t);
  CARRY.rotation.z = Math.sin(t * 2.1) * (.012 + stress * .022) * (1 - calm);
  CARRY.position.y = Math.sin(t * 3.3) * .008 * (1 - calm);
  FLOORS.forEach((f, i) => f.scale.setScalar(1 + bump(t, .4 + i * .2, .8 + i * .2, .2) * .1));
  pop(APP, t, E.tower - .2);
  const flashB = 1 + bump(t, E.block - .1, E.block + 1, .2) * .25 + bump(t, E.holding, E.holding + 1.2, .3) * .3;
  BLOCK.scale.setScalar(flashB);

  // keeper
  keeper.face(t > E.person - .2 && t < E.money + .4 ? "sad" : "smile");
  keeper.head.rotation.x = t > E.y2022 && t < E.helper ? .22 : 0;
  keeper.head.rotation.y = t > E.strangers && t < E.helper ? Math.sin(t * 5) * .25 : t > E.tests && t < E.engineer ? Math.sin(t) * .2 : 0;
  KEEP.position.y = bump(t, E.strangers, E.helper) * Math.abs(Math.sin(t * 9)) * .02;
  SWEAT.forEach((s, i) => { const u = (t * .9 + i * .33) % 1; s.visible = t > E.person && t < E.helper && u < .8; s.position.set((i % 2 ? .2 : -.2) + (i % 2 ? u : -u) * .18, 1.05 - u * .45, -.14); });
  pop(CAL, t, E.y2022, E.strangers - .2);
  pop(ZERO, t, E.free - .2, E.y2022 - .2); if (t > E.unpaid - .2) { pop(ZERO, t, E.unpaid - .1, E.strangers - .2); }

  // strangers and bubbles
  STRANGERS.forEach((s, i) => { pop(s.o, t, E.strangers - .1 + i * .15, E.helper - .2); s.p.arms[1].rotation.x = -2.0 + Math.sin(t * 9 + i) * .5; s.o.position.y = Math.abs(Math.sin(t * 6 + i)) * .04; });
  [E.hurry, E.help, E.help + .35].forEach((at, i) => { pop(PUSH[i], t, at - .1, E.helper - .1); PUSH[i].rotation.z = Math.sin(t * 7 + i) * .05; });

  // helper
  pop(HELP, t, E.helper - .3, E.servers - 1.1);
  HELP.position.x = .95 + .9 * (1 - eOut(seg(t, E.helper - .3, E.helper + .5))) - .24 * sm(E.mistake + .4, E.y2024, t);
  HELP.position.y = Math.abs(Math.sin(t * 3)) * .02;
  HELP.rotation.y = -.35;
  helper.face(t > E.keys - .1 ? "sly" : "smile");
  const busy = t > E.two && t < E.keys;
  helper.arms.forEach((a, i) => a.rotation.x = busy ? -1.5 + Math.sin(t * 13 + i * PI) * .5 : t > E.keys && i ? -2.3 : Math.sin(t * 2 + i) * .1);
  pop(HI, t, E.helper + .1, E.two - .2);
  TICKS.forEach((k, i) => pop(k, t, E.two + i * .27, E.so - .2));
  const ku = ease(seg(t, E.so, E.keys + .2));
  pop(KEY, t, E.so - .1, E.y2024 - .2); KEY.position.set(lerp(-.3, .5, ku), lerp(1.1, .78, ku) + Math.sin(ku * PI) * .5, .8); KEY.rotation.z = Math.sin(t * 4) * .2; KEY.scale.multiplyScalar(1.1);

  // hidden door + servers
  const opened = ease(seg(t, E.secret - .1, E.secret + .5)) * (1 - ease(seg(t, E.door, E.door + .6)));
  pop(DOOR, t, E.backdoor - .15, E.alarm + .8); doorLeaf.rotation.y = -opened * 2.0;
  pop(SERVERS, t, E.servers - .9, E.anyone - .2);
  WIRE.forEach((d, i) => d.visible = t > E.servers - .5 + i * .07 && t < E.anyone - .1);
  LEDS.forEach((l, i) => l.material.color.setHex(t > E.servers + .4 + i * .15 ? 0xff4b4b : 0x38e070));

  // read code vs download
  pop(PAGE, t, E.anyone - .1, E.tests - .3);
  pop(DL, t, E.trap - .5, E.tests - .3);
  LID.rotation.x = -ease(seg(t, E.download - .2, E.download + .3)) * 1.9;
  pop(BUG, t, E.download, E.tests - .3); BUG.position.y = .42 + eOut(seg(t, E.download, E.download + .4)) * .14 + Math.sin(t * 8) * .015;

  // tests, releases
  pop(LAMPS, t, E.tests - .2, E.until - .2);
  lamps.forEach((l, i) => l.material.color.setHex(t > E.tests + i * .2 ? 0x38e070 : 0x8b8fa0));
  PARCELS.forEach(g => { const at = E.releases - .2 + g.userData.i * .22, u = seg(t, at, at + 1.4); g.visible = u > 0 && u < 1; g.position.set(lerp(.15, 1.6, u), .25 + Math.sin(u * PI) * 1.1, .8); g.rotation.y = u * 4; });

  // engineer
  pop(ENG, t, E.engineer - .4, E.never - .3);
  eng.face(t > E.half && t < E.dug ? "sad" : "smile");
  eng.arms.forEach((a, i) => a.rotation.x = t > E.alarm - .2 && i ? -2.7 + Math.sin(t * 8) * .2 : -1.15 + Math.sin(t * (t > E.dug ? 14 : 5) + i * PI) * .15);
  pop(WATCH, t, E.logins - .2, E.dug - .2); WATCH.set(t < E.half ? "0.3 s" : "0.8 s");
  const mu = ease(seg(t, E.dug - .1, E.door + .2));
  pop(MAG, t, E.dug - .2, E.alarm - .2); MAG.position.set(lerp(-.6, .17, mu), lerp(.8, 1.34, mu), lerp(1.3, .25, mu));
  pop(BELL, t, E.alarm - .2, E.never - .2); bellIn.rotation.z = Math.sin(t * 18) * .35 * bump(t, E.alarm, E.lucky);
  RINGS.forEach((r, i) => { const u = (t * 1.4 + i / 3) % 1; r.visible = t > E.alarm && t < E.lucky; r.scale.setScalar(.8 + u * 1.3); });

  // fixes
  pop(LIST, t, E.list - .2, E.rush - .2); listB.set(String(Math.max(0, Math.min(5, Math.floor((t - E.list) / .3)))));
  pop(WAIT, t, E.rush - .2, E.profit - .2); NEWBOX.position.y = .65 + eOut(1 - seg(t, E.rush, E.rush + .5)) * .7; NEWBOX.rotation.y = Math.sin(t * 2) * .15;
  pop(LIVE, t, E.live - .2, E.profit - .2);
  pop(JAR, t, E.profit - .1, E.somewhere);
  COINS.forEach((c, i) => { const at = E.money - .2 + i * .09, u = seg(t, at, at + .8); c.visible = u > 0 && u < 1; if (!c.visible) return; c.position.set(lerp(-1.3, -.55, u) + (hash(i) - .5) * .15, lerp(1.9 + hash(i + 3) * .4, .32, eIn(u)), .55); c.rotation.set(t * 8 + i, 0, PI / 2); });
  PALS.forEach((q, i) => pop(q.o, t, E.money + .15 + i * .22));

  // somewhere else
  pop(FAR, t, E.because - .5); pop(WHO, t, E.somewhere - .1); WHO.position.y = 2.15 + Math.sin(t * 3) * .04;

  // sparks on the named beats
  const hits = [[E.block, V(0, 1.36, .1)], [E.keys, V(.7, 1.2, .7)], [E.download, V(.72, .75, 1.2)], [E.door, V(.15, 1.34, .1)], [E.nobody, V(0, 1.36, .1)]];
  SPARKS.forEach(s => s.visible = false);
  hits.forEach(([at, q]) => { const u = seg(t, at, at + .8); if (u <= 0 || u >= 1) return; SPARKS.forEach((s, i) => { const an = i / SPARKS.length * 6.28; s.visible = true; s.position.set(q.x + Math.cos(an) * u * .9, q.y + Math.sin(an) * u * .9, q.z + .3); s.scale.setScalar(1 - u); }); });
}

// ---------- camera (one continuous move)
const orbit = (c, at, r = .35) => t => V(c[0] + Math.sin((t - at) * .5) * r, c[1], c[2]);
const push = (a, b, t0, t1) => t => vl(V(...a), V(...b), ease(seg(t, t0, t1)));
// ---------- inya.tv sign on the floor in front of the set
const INYA_SIGN = grp(0, .02, 2.35);
{ mesh(new THREE.PlaneGeometry(1.3, .4), BASIC(0x1b1c21), 0, 0, 0, INYA_SIGN, false).rotation.x = -PI / 2;
  mesh(new THREE.PlaneGeometry(1.18, .32), BASIC(0xffffff, { map: ctex(1540, 420, g => g.drawImage(logo, 0, 0, 1540, 420)), transparent: true }), 0, .004, 0, INYA_SIGN, false).rotation.x = -PI / 2; }

const KF = [
  { t: 0, p: push([2.6, 5.2, 11], [1.2, 2.8, 8.4], 0, 2.6), l: V(0, 1.7, -.2), f: 40, g: .01 },
  { t: E.tower - .4, p: V(-1.6, 2.6, 8.0), l: V(0, 1.75, -.3), f: 40, g: 1.1 },
  { t: E.block - .5, p: push([.5, 1.6, 4.6], [.25, 1.5, 3.9], E.block, E.dep + 1), l: V(0, 1.3, -.3), f: 36, g: .9 },
  { t: E.person - .3, p: V(-1.3, 1.5, 4.8), l: V(0, 1.05, -.3), f: 37, g: .9 },
  { t: E.y2022 - .3, p: V(-.5, 2.1, 5.8), l: V(-.3, 1.35, -.1), f: 36, g: 1.0 },
  { t: E.unpaid - .3, p: V(.6, 1.6, 5.4), l: V(.15, 1.1, 0), f: 36, g: 1.0 },
  { t: E.strangers - .3, p: V(0, 3.0, 8.2), l: V(0, 1.2, .2), f: 40, g: 1.1 },
  { t: E.helper - .4, p: V(1.9, 1.9, 6.0), l: V(.4, 1.15, .2), f: 36, g: 1.0 },
  { t: E.two - .2, p: push([1.5, 2.0, 5.4], [1.1, 1.9, 4.8], E.two, E.so), l: V(.5, 1.25, .1), f: 36, g: .9 },
  { t: E.so - .2, p: V(.2, 2.3, 6.3), l: V(.2, 1.35, .1), f: 37, g: .9 },
  { t: E.mistake - .2, p: V(.8, 1.7, 4.9), l: V(.55, 1.05, .35), f: 36, g: .5 },
  { t: E.y2024 - .3, p: V(-.9, 2.2, 5.6), l: V(0, 1.45, -.3), f: 37, g: 1.1 },
  { t: E.secret - .3, p: V(.35, 1.6, 3.8), l: V(.1, 1.3, -.2), f: 36, g: .9 },
  { t: E.servers - .6, p: V(2.0, 2.3, 6.2), l: V(.45, 1.0, -.3), f: 38, g: 1.0 },
  { t: E.anyone - .3, p: V(-1.6, 2.0, 5.6), l: V(-.4, .95, .7), f: 36, g: 1.1 },
  { t: E.wrong - .2, p: V(.3, 2.2, 6.4), l: V(0, .85, .7), f: 36, g: .7 },
  { t: E.download - .4, p: push([1.5, 1.8, 4.6], [1.1, 1.7, 4.0], E.download, E.tests), l: V(.5, .4, 1.0), f: 36, g: 1.0 },
  { t: E.tests - .3, p: V(-1.6, 2.4, 6.2), l: V(-.35, 1.0, .4), f: 37, g: 1.0 },
  { t: E.releases - .3, p: V(.6, 2.6, 7.2), l: V(.2, 1.1, .2), f: 38, g: 1.0 },
  { t: E.until - .3, p: V(.2, 3.6, 9.4), l: V(0, 1.4, 0), f: 40, g: 1.0 },
  { t: E.engineer - .3, p: V(-1.8, 1.9, 5.4), l: V(-.55, .95, .8), f: 36, g: 1.1 },
  { t: E.logins - .3, p: V(-.2, 2.0, 5.2), l: V(-.5, 1.35, .9), f: 36, g: .9 },
  { t: E.dug - .3, p: V(-.9, 1.9, 4.6), l: V(-.1, 1.15, .3), f: 36, g: .8 },
  { t: E.alarm - .3, p: V(.4, 2.5, 6.8), l: V(-.35, 1.35, .3), f: 38, g: .9 },
  { t: E.lucky - .3, p: V(1.4, 2.0, 6.4), l: V(0, 1.4, 0), f: 37, g: .8 },
  { t: E.never - .3, p: push([.2, 2.3, 7.4], [0, 2.0, 5.8], E.never, E.list), l: V(0, 1.6, -.3), f: 38, g: .9 },
  { t: E.list - .3, p: V(-1.5, 2.1, 5.2), l: V(-.5, 1.4, .3), f: 37, g: 1.0 },
  { t: E.rush - .3, p: V(1.7, 2.1, 5.4), l: V(.55, 1.05, .6), f: 37, g: 1.1 },
  { t: E.profit - .3, p: V(-1.5, 2.2, 6.2), l: V(-.35, 1.0, .1), f: 38, g: 1.1 },
  { t: E.nobody - .5, p: orbit([0, 3.4, 8.6], E.nobody, 1.5), l: V(0, 1.45, -.2), f: 40, g: 1.2 },
  { t: E.because - .3, p: V(1.0, 2.6, 7.4), l: V(-.1, 1.5, -.3), f: 40, g: 1.1 },
  { t: E.somewhere - .4, p: push([2.2, 4.4, 10.5], [3.2, 5.6, 12.8], E.somewhere, END), l: V(-1.6, 1.3, -1.7), f: 40, g: 1.4 },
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
const TOP = FX(540, 340);
document.head.insertAdjacentHTML("beforeend", "<style>.ov .lab:not(.big){background:#2b2733;padding:14px 30px;border-radius:30px;border:6px solid #1d1a1f;box-shadow:0 7px 0 #1d1a1f}.ov .r2 .lab{white-space:nowrap;font-size:48px !important}.ov .lab.big{background:#2b2733;padding:14px 40px;border-radius:30px}</style>");

O(tag("COPY FREE CODE"), .1, E.have - .15, TOP);
O(mk("AN APP!", "green"), E.have, E.tower - .3, TOP);
O(lab("ONE TINY BLOCK", "yel wide"), E.block - .2, E.dep - .15, TOP);
O(name("THAT'S THE", "DEPENDENCY"), E.dep - .1, E.person - .15, TOP);
O(lab("ONE PERSON", "cyan wide"), E.person, E.free - .15, TOP);
O(mx("PAID: NOTHING", "red wide"), E.free, E.y2022 - .15, TOP);
O(tag("\u23EA 2022"), E.y2022, E.unpaid - .15, TOP);
O(badge("UNPAID", "A HOBBY PROJECT"), E.unpaid, E.struggling - .15, TOP);
O(lab("STRUGGLING", "cyan wide"), E.struggling, E.strangers - .15, TOP);
O(mx("PRESSURE", "red wide"), E.strangers + .2, E.helper - .2, TOP);
O(mk("A HELPER!", "green wide"), E.helper, E.two - .15, TOP);
O(tag("\u23E9 ABOUT 2 YEARS"), E.two, E.so - .15, TOP);
O(lab("GETS THE KEYS", "yel wide"), E.keys - .8, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.y2024 - .15, FX(540, 400), { slam: 1, rot: -7 });
O(tag("\u23E9 2024"), E.y2024, E.backdoor - .15, TOP);
O(stamp("BACKDOOR"), E.backdoor, E.secret - .1, FX(540, 380), { slam: 1, rot: 6 });
O(lab("A SECRET WAY IN", "red wide"), E.secret - .1, E.servers + .4, TOP);
O(mx("SERVERS", "red wide"), E.servers + .45, E.anyone - .15, TOP);
O(lab("ANYONE CAN READ IT", "cyan wide"), E.anyone, E.check - .15, TOP);
O(lab("SO IT'S CHECKED?", "yel wide"), E.check, E.wrong - .1, TOP);
O(stamp("WRONG"), E.wrong - .15, E.trap - .2,FX(540, 380), { slam: 1, rot: -6 });
O(lab("LOOKS FINE HERE", "green wide"), E.trap - .1,E.download - .15, TOP);
O(name("THAT'S THE", "TRAP"), E.download - .1, E.tests - .2, TOP);
O(mk("TESTS PASS", "green wide"), E.tests, E.releases - .1, TOP);
O(mk("RELEASES SHIP", "green wide"), E.releases, E.fine - .1, TOP);
O(mk("ALL FINE", "green wide"), E.fine, E.until - .1, TOP);
O(lab("UNTIL\u2026", "yel big"), E.until, E.engineer - .1, TOP);
O(lab("ONE ENGINEER", "cyan wide"), E.engineer, E.logins - .15, TOP);
O(lab("SLOW LOGINS", "red wide"), E.logins, E.half - .1, TOP);
O(badge("+0.5 s", "PER LOGIN"), E.half, E.dug - .15, TOP);
O(lab("DIGGING\u2026", "cyan wide"), E.dug, E.door - .15, TOP);
O(mk("FOUND IT", "green wide"), E.door, E.alarm - .15, TOP);
O(lab("ALARM RAISED", "red wide"), E.alarm, E.lucky - .15, TOP);
O(stamp("LUCKY"), E.lucky - .45, E.never - .05, FX(540, 380), { slam: 1, rot: 6 });
O(name("NEVER ASSUME", "SOMEONE IS CHECKING"), E.never + .2, E.list - .2, TOP);
O(mk("LIST WHAT YOU USE", "green wide"), E.list, E.rush - .2, TOP);
O(mk("WAIT, THEN UPDATE", "green wide"), E.rush, E.profit - .2, TOP);
O(mk("GIVE BACK", "green wide"), E.profit, E.money - .2, TOP);
O(badge("MONEY OR TIME", "BOTH HELP"), E.money - .1, E.nobody + .35, TOP);
O(mk("MANY HANDS", "green wide"), E.nobody + .45, E.because - .2, TOP);
O(tag("COPY FREE CODE"), E.because, E.somewhere - .15, TOP);
O(lab("WHO HOLDS IT?", "yel wide"), E.somewhere, END + 1, TOP);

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
const FLASHES = [[E.mistake, .35], [E.backdoor, .4], [E.wrong, .3], [E.never, .4]];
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
