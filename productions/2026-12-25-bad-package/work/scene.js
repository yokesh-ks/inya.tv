// ================= PACKAGE: a parcel, a hidden bug, secrets, copies spreading =================
flat(80, 80, 0xd6cbb8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe0d6c4, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const PARCEL = () => { const g = grp(); box(.55, .42, .45, M(0xd8a86a), 0, .21, 0, g, .03); box(.1, .43, .46, M(0x8a5a3a), 0, .21, 0, g, .01); return g; };
const PK = PARCEL(); const LID = grp(0, .44, 0, PK); box(.57, .07, .47, M(0xe8bd80), 0, 0, 0, LID, .02);
const BUG = grp(); sph(.15, M(0xd83b46), 0, 0, 0, BUG); sph(.085, M(0x2b2733), 0, .12, .08, BUG); [-.1, 0, .1].forEach(y => [-1, 1].forEach(s => box(.13, .02, .02, M(0x2b2733), s * .17, y * .6, 0, BUG, 0, false)));
// laptop with secrets
const LAP = grp(.6, 0, -.1); box(.9, .08, .6, M(0x8b90a0), 0, .55, 0, LAP, .02); cyl(.05, .05, .5, M(0x55607e), 0, .27, 0, LAP); box(.9, .55, .05, M(0x2b2733), 0, .87, -.3, LAP, .02); textPlane("YOUR LAPTOP", .78, .16, 0, .93, -.27, LAP, "#2e3a5c", "#ffffff", 80);
const KEYS = [0, 1, 2].map(i => { const g = grp(); cyl(.07, .07, .04, M(0xffcf3f), 0, 0, 0, g).rotation.x = PI / 2; box(.18, .04, .03, M(0xffcf3f), .13, 0, 0, g, 0); return g; });
const THIEF = grp(-1.55, 0, -.5); THIEF.rotation.y = .6; const th = person(0x2b2733, THIEF, 0x1d1a1f);
const SPREAD = [[-1.2, 1.2], [0, 1.6], [1.2, 1.2], [-1.9, .2], [1.9, .3]].map(([x, z]) => { const g = PARCEL(); g.position.set(x, 0, z); g.scale.setScalar(.7); const d = sph(.12, M(0xd83b46), 0, .6, 0, g); return g; });
const SW = board(1.25, .5, 460, 190, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "install scripts: OFF", w / 2, h / 2 + 4, 46, "#fff"); }, -.2, 1.8, .2, scene, "");
const IMP = board(1.0, .45, 380, 170, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "import ...", w / 2, h / 2 + 4, 62, "#c92a2a"); }, .35, 1.3, .7, scene, "");
const LOCK = board(1.2, .55, 440, 200, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "\uD83D\uDD12 lockfile", w / 2, 70, 56, "#fff"); word(g, "wait a few days", w / 2, 145, 40, "#ffcf3f"); }, -.3, 2.15, .2, scene, "");
const SAFE = grp(.15, 0, -.9); box(.7, .75, .5, M(0x55607e), 0, .38, 0, SAFE, .05); cyl(.13, .13, .05, M(0xffcf3f), 0, .42, .27, SAFE).rotation.x = PI / 2; textPlane("SECRETS", .7, .16, 0, .9, .27, SAFE, "#fffdf4", "#1d1a1f", 90);
const SCOPE = board(1.3, .5, 480, 190, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "publish ONE package", w / 2, h / 2 + 4, 36, "#14663a"); }, .2, 1.9, .1, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.grab, E.scripts - .2, .5) * .55, bump(t, E.mistake, E.lock - .2, .4) * .45);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const u = sm(E.install - .5, E.install + .7, t); PK.position.set(lerp(-1.3, -.35, u), Math.sin(u * PI) * .5, .5);
  const open = sm(E.script - .2, E.script + .4, t) * (1 - sm(E.scripts - .2, E.scripts + .2, t)); LID.position.set(-.3 * open, .44 + .35 * open, 0); LID.rotation.z = open * .9;
  BUG.visible = t > E.script - .2 && t < E.scripts; const hop = sm(E.grab - .3, E.grab + .5, t); BUG.position.set(lerp(-.35, .7, hop), lerp(.75, .85, hop) + Math.sin(hop * PI) * .7 + Math.sin(t * 9) * .04, lerp(.55, .3, hop));
  KEYS.forEach((k, i) => { const a = sm(E.grab + .3 + i * .2, E.grab + 1.5 + i * .2, t); k.visible = t > E.grab + .3 + i * .2 && t < E.publish; k.position.set(lerp(.8 + i * .15, -1.5, a), lerp(.75, 1.0, a) + Math.sin(a * PI) * .8, lerp(.3, -.3, a)); k.rotation.z = a * 6; });
  pop(THIEF, t, E.grab - .1, E.scripts - .1); th.face("sly"); th.arms[1].rotation.x = -1.4;
  SPREAD.forEach((g, i) => pop(g, t, (i < 3 ? E.yours + i * .15 : E.everyone + (i - 3) * .2), E.scripts - .1));
  pop(SW, t, E.scripts - .15, E.lock - .2); pop(IMP, t, E.imports - .5, E.lock - .2);
  LAP.visible = t < E.secrets - .2; pop(SAFE, t, E.secrets - .15); pop(LOCK, t, E.lock - .1, E.secrets - .2); pop(SCOPE, t, E.keys - .2, E.safe - 1.2);
  sparks(t, [[E.install + .7, V(-.35, .8, .6)], [E.grab, V(.8, 1.1, .3)], [E.everyone, V(0, .7, 1.6)], [E.scripts, V(-.35, 2.1, .3)], [E.secrets, V(.15, 1.1, -.6)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.6, 8.4], [-.9, 2.0, 5.2], 0, 2.6), l: V(-.2, .8, .2), f: 39, g: .01 },
  { t: E.script - .3, p: V(-.8, 2.4, 5.0), l: V(-.2, .8, .3), f: 39, g: 1.0 },
  { t: E.grab - .3, p: V(0, 2.6, 6.6), l: V(-.1, .9, 0), f: 40, g: 1.0 },
  { t: E.publish - .3, p: V(0, 4.4, 8.4), l: V(0, .4, .5), f: 41, g: 1.3 },
  { t: E.real - .3, p: orbit([.4, 4.0, 8.2], E.real, 1.4), l: V(0, .5, .5), f: 41, g: 1.0 },
  { t: E.scripts - .3, p: V(.2, 2.4, 6.0), l: V(0, 1.2, .2), f: 39, g: 1.0 },
  { t: E.lock - .3, p: V(-.6, 2.4, 6.2), l: V(0, 1.2, 0), f: 39, g: 1.0 },
  { t: E.secrets - .3, p: V(1.0, 2.2, 5.4), l: V(0, 1.0, -.4), f: 39, g: 1.0 },
  { t: E.safe - .5, p: push([.6, 2.4, 6.4], [1.0, 3.4, 9.2], E.safe - .5, END), l: V(0, 1.0, -.2), f: 40, g: 1.2 },
];

O(tag("NEED A FEATURE? INSTALL IT"), .1, E.errors - .15, TOP);
O(mk("NO ERRORS", "green wide"), E.errors, E.script - .2, TOP);
O(mx("A HIDDEN SCRIPT", "red wide"), E.script, E.grab - .15, TOP);
O(mx("SECRETS TAKEN", "red wide"), E.grab, E.publish - .15, TOP);
O(lab("COPIES ITSELF INTO YOURS", "red big"), E.publish, E.worm - .2, TOP);
O(stamp("A WORM"), E.worm - .15, E.real - .2, FX(540, 370), { slam: 1, rot: -6 });
O(lab("REAL PACKAGES GET HIJACKED", "yel wide"), E.real, E.scripts - .15, TOP);
O(mk("SCRIPTS OFF", "green"), E.scripts, E.enough - .2, TOP);
O(lab("ENOUGH?", "cyan wide"), E.enough, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.lock - .2, FX(540, 370), { slam: 1, rot: 6 });
O(mk("LOCK AND WAIT", "green wide"), E.lock, E.secrets - .15, TOP);
O(mk("HIDE SECRETS", "green"), E.secrets, E.keys - .15, TOP);
O(mk("SMALL KEYS", "green"), E.keys, E.safe - 1.3, TOP);
O(name("INSTALLED IS NOT", "SAFE"), E.safe - 1.2, END + 1, TOP);
const FLASHES = [[E.grab, .4], [E.worm, .35], [E.mistake, .3]];
