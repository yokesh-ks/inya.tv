// ================= YEAR 2038: a counter, a small box that fills, a calendar that flips back, a bigger box =================
flat(80, 80, 0xc9d3e3, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd5ddea, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const CAL = board(1.2, .72, 440, 265, (g, w, h, s) => { const [y, col] = s.split("|"); card(g, w, h, "#fffdf4"); g.fillStyle = col; g.fillRect(12, 12, w - 24, 70); word(g, "year", w / 2, 48, 42, "#fff"); word(g, y, w / 2, 172, 108, "#1d1a1f"); }, 0, 1.65, -.3, scene, "1970|#2e3a5c");
const BOXG = grp(-.45, 0, .3); box(.6, .06, .45, M(0x55607e), 0, .04, 0, BOXG, .01); [-.3, .3].forEach(x => box(.05, .75, .45, M(0x55607e), x, .42, 0, BOXG, .01));
const FILL = box(.52, 1, .4, M(0x4f8ef0), 0, 0, 0, BOXG, .01); const SMALL = textPlane("32 bits", .55, .17, 0, .98, .1, BOXG, "#fffdf4", "#1d1a1f", 90);
const BIG = grp(.55, 0, .3); box(.7, .06, .45, M(0x38a870), 0, .04, 0, BIG, .01); [-.35, .35].forEach(x => box(.05, 1.25, .45, M(0x38a870), x, .66, 0, BIG, .01)); box(.6, .14, .4, M(0x6ff0c0), 0, .15, 0, BIG, .01); textPlane("64 bits", .55, .17, 0, 1.48, .1, BIG, "#38a870", "#ffffff", 90);
const DEV = grp(.6, 0, .6); box(.4, .5, .3, M(0x8a8f9e), 0, .3, 0, DEV, .06); box(.24, .14, .02, M(0x6ff0c0), 0, .4, .16, DEV, 0, false); textPlane("old device", .6, .17, 0, .72, .1, DEV, "#fffdf4", "#1d1a1f", 80);
const LOAN = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "loan to 2056", w / 2, h / 2 + 4, 50, "#1d1a1f"); }, .5, 1.25, .5, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.flips, E.find - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  let y = Math.round(1970 + 56 * sm(.2, E.small, t) + 12 * sm(E.small, E.full, t)), col = "#2e3a5c";
  if (t > E.full - .1) y = 2038;
  if (t > E.flips + .7) { y = 1901; col = "#e5484d"; }
  if (t > E.bigger + .5) { y = 2038; col = "#38a870"; }
  CAL.set(y + "|" + col); CAL.rotation.z = t > E.flips && t < E.flips + .7 ? Math.sin((t - E.flips) * 20) * .2 : 0;
  let f = .08 + .64 * sm(.5, E.full, t); if (t > E.flips + .7) f = .04;
  FILL.scale.y = f; FILL.position.y = .07 + f / 2; FILL.material = t > E.full - .2 && t < E.flips + .7 ? M(0xe5484d) : M(0x4f8ef0);
  BOXG.visible = !(t > E.bigger + .3); if (t > E.full && t < E.flips) BOXG.rotation.z = Math.sin(t * 35) * .03; else BOXG.rotation.z = 0;
  pop(BIG, t, E.bigger - .1, E.old - .3); if (t > E.early - .4) { BIG.visible = true; BIG.scale.setScalar(1); }
  pop(LOAN, t, E.mistake, E.find - .2); pop(DEV, t, E.old - .2, E.early - .5);
  if (t > E.old + 1.2) DEV.position.y = 2.6 * sm(E.old + 1.2, E.old + 2.0, t); else DEV.position.y = 0;
  sparks(t, [[E.flips + .7, V(0, 2.0, .2)], [E.bigger + .3, V(.55, .8, .7)], [E.test, V(0, 2.0, .2)], [E.early, V(0, 1.2, .8)]]);
}

const KF = [
  { t: 0, p: push([.8, 2.6, 6.2], [-.8, 2.4, 5.2], 0, 2.4), l: V(0, 0.90, 0), f: 40, g: .01 },
  { t: E.small - .3, p: V(-.8, 2.6, 6.6), l: V(-.1, 0.60, 0), f: 41, g: 1.0 },
  { t: E.full - .3, p: V(0, 2.8, 7.0), l: V(0, 0.70, 0), f: 41, g: 1.0 },
  { t: E.mistake - .3, p: V(.8, 2.8, 6.8), l: V(.1, 0.70, 0), f: 41, g: 1.0 },
  { t: E.bigger - .3, p: V(.6, 2.8, 7.2), l: V(0, 0.70, 0), f: 41, g: 1.0 },
  { t: E.old - .3, p: V(.9, 2.6, 6.8), l: V(.1, 0.60, 0), f: 41, g: 1.0 },
  { t: E.early - .5, p: push([0, 2.8, 7.2], [1.2, 3.6, 9.0], E.early - .5, END), l: V(0, 0.70, 0), f: 40, g: 1.2 },
];

O(tag("SECONDS SINCE 1970"), .1, E.small - .25, TOP);
O(lab("A SMALL BOX", "yel wide"), E.small - .2, E.full - .25, TOP);
O(mx("2038: FULL", "red wide"), E.full - .2, E.flips - .25, TOP);
O(mx("BACK TO 1901", "red wide"), E.flips - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.find - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("FIND EVERY CLOCK", "green wide"), E.find - .1, E.bigger - .25, TOP);
O(mk("A BIGGER BOX", "green wide"), E.bigger - .2, E.test - .25, TOP);
O(mk("TEST THE FUTURE", "green wide"), E.test - .2, E.old - .25, TOP);
O(mk("REPLACE OLD DEVICES", "green wide"), E.old - .2, E.early - .5, TOP);
O(name("FIX IT EARLY,", "WHILE IT'S BORING"), E.early - .4, END + 1, TOP);
const FLASHES = [[E.flips + .7, .5], [E.mistake, .3]];
