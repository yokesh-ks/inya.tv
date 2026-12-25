// ================= DOORBELL: a door, a camera, a cloud, a chip, a leaf, a visitor =================
flat(80, 80, 0xc8ddd8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd4e6e2, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

box(2.3, 2.0, .2, M(0xf1e3c8), 0, 1.0, -.6, scene, .03); box(.8, 1.45, .06, M(0xa4663c), .35, .73, -.48, scene, .02); sph(.05, M(0xffcf3f), .62, .72, -.43);
const CAM = grp(-.45, 1.05, -.42); box(.26, .46, .12, M(0x2b2733), 0, 0, 0, CAM, .04); const LENS = sph(.075, BASIC(0x6fb1f5), 0, .09, .08, CAM, false, 10); sph(.045, BASIC(0xd83b46), 0, -.11, .07, CAM, false, 8);
const NET = grp(-.55, 2.25, -.3); [[0, 0, .3], [.3, -.05, .22], [-.3, -.06, .2]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, NET)); textPlane("CLOUD", .55, .17, 0, -.02, .32, NET, "#2e3a5c", "#ffffff", 90);
const FR = Array.from({ length: 5 }, () => box(.16, .12, .02, M(0x4f8ef0), 0, 0, 0, scene, .005));
const CHIP = grp(-.45, 1.05, .25); box(.46, .46, .09, M(0x38a870), 0, 0, 0, CHIP, .02); box(.26, .26, .06, M(0x2b2733), 0, 0, .06, CHIP, .02);
const ASK = board(.95, .42, 360, 160, (g, w, h, s) => { card(g, w, h, s === "y" ? "#38a870" : s === "n" ? "#8a8f9e" : "#fffdf4"); word(g, s === "y" ? "\uD83D\uDD14 ring!" : s === "n" ? "leaf: ignore" : "a person?", w / 2, h / 2 + 4, 54, s ? "#fff" : "#1d1a1f"); }, -.1, 2.15, .3, scene, "");
const LEAF = sph(.13, M(0x6cbf5a), 0, 0, 0, scene); LEAF.scale.set(1, .35, .7);
const P = person(0xf2a65a, scene); const PG = P.head.parent;
const X = board(.7, .36, 260, 134, (g, w, h) => { card(g, w, h, "#e5484d"); word(g, "offline", w / 2, h / 2 + 4, 52, "#fff"); }, .55, 2.0, .1, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.drops, E.chip - .2, .3) * .45, bump(t, E.mistake, E.hard - .2, .3) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const cloudy = t < E.chip - .2 || t > E.hard - .2;
  NET.visible = cloudy;
  const sending = (t > .6 && t < E.drops) || (t > E.streaming && t < E.chip - .2) || (t > E.hard && t < E.edge);
  FR.forEach((f, i) => { const u = (t * (t > E.hard ? .5 : 1.1) + i / 5) % 1; f.visible = sending && (t < E.hard || i === 0); f.position.set(lerp(-.45, -.55, u), lerp(1.2, 2.4, u), lerp(-.3, -.2, u) + Math.sin(u * PI) * .5); });
  pop(X, t, E.drops - .1, E.streaming - .2); if (t > E.down - .2 && t < E.mistake - .5) { X.visible = true; X.scale.setScalar(1); }
  LENS.visible = !(t > E.drops && t < E.streaming - .2) || Math.sin(t * 20) > 0;
  pop(CHIP, t, E.chip - .15, E.final - .2); CHIP.position.z = lerp(.25, .25, 0); CHIP.rotation.z = Math.sin(t * 2) * .05;
  pop(ASK, t, E.person - .2, E.down - .2); ASK.set(t > E.visitor ? "y" : t > E.leaf ? "n" : "");
  const lf = seg(t, E.leaf - .5, E.leaf + 1.2); LEAF.visible = t > E.leaf - .5 && t < E.visitor; LEAF.position.set(lerp(-1.3, .3, lf), 1.5 - lf * .9 + Math.sin(t * 7) * .1, .5); LEAF.rotation.z = t * 3;
  PG.visible = t > E.visitor - .3; const w = sm(E.visitor - .3, E.visitor + .5, t); PG.position.set(lerp(1.6, .4, w), 0, .35); PG.rotation.y = -.4; PG.scale.setScalar(1.25);
  sparks(t, [[E.chip, V(-.45, 1.1, .5)], [E.visitor + .3, V(-.45, 1.2, .5)], [E.hard, V(-.55, 2.4, .1)], [E.final, V(0, 1.2, .5)]]);
}

const KF = [
  { t: 0, p: push([1.4, 2.4, 6.0], [-1.0, 2.0, 4.8], 0, 2.4), l: V(-.2, 1.1, -.2), f: 40, g: .01 },
  { t: E.drops - .3, p: V(0, 2.4, 7.2), l: V(0, 1.2, -.2), f: 40, g: 1.0 },
  { t: E.chip - .3, p: V(-1.4, 2.0, 5.6), l: V(-.2, 1.1, 0), f: 40, g: 1.0 },
  { t: E.leaf - .6, p: V(.6, 2.4, 6.6), l: V(0, 1.1, 0), f: 40, g: 1.0 },
  { t: E.hard - .4, p: V(0, 2.4, 7.2), l: V(0, 1.3, -.2), f: 40, g: 1.0 },
  { t: E.final - .3, p: push([.2, 2.4, 7.0], [1.2, 3.0, 8.8], E.final - .3, END), l: V(0, 1.1, -.2), f: 40, g: 1.2 },
];

O(tag("EVERY FRAME TO THE CLOUD"), .1, E.drops - .15, TOP);
O(mx("NO INTERNET: BLIND", "red wide"), E.drops - .1, E.streaming - .2, TOP);
O(mx("ALWAYS STREAMING", "red wide"), E.streaming - .1, E.chip - .2, TOP);
O(lab("1. A SMALL CHIP", "yel wide"), E.chip - .1, E.sensor - .2, TOP);
O(lab("2. A TINY MODEL", "cyan wide"), E.sensor - .1, E.down - .25, TOP);
O(mk("WORKS OFFLINE", "green wide"), E.down - .2, E.mistake - .5, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.hard - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("HARD CASES: CLOUD", "green wide"), E.hard - .1, E.final - .2, TOP);
O(name("THAT IS", "EDGE COMPUTING"), E.edge - 1.0, END + 1, TOP);
const FLASHES = [[E.drops, .35], [E.mistake, .35]];
