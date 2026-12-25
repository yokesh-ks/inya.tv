// ================= SERVERLESS: a function, then layers built under it =================
flat(80, 80, 0xc9d3e3, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd4ddec, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const layer = (label, col, y, w) => { const g = grp(0, y, 0); box(w, .28, .8, M(col), 0, 0, 0, g, .03); textPlane(label, w * .7, .2, 0, 0, .42, g, "#fffdf4", "#1d1a1f", 90); return g; };
const HW = layer("HARDWARE", 0x55607e, .18, 2.0), OS = layer("OPERATING SYSTEM", 0x4f8ef0, .48, 1.9), BOXL = layer("SEALED BOX", 0x38a870, .78, 1.3), RT = layer("RUNTIME", 0xf2a65a, 1.08, 1.0);
const FN = grp(0, 1.4, 0); box(.7, .3, .5, M(0xffcf3f), 0, 0, 0, FN, .05); textPlane("your function", .66, .17, 0, 0, .27, FN, "#fffdf4", "#1d1a1f", 80);
const N = [-.82, .82].map(x => { const g = grp(x, .78, -.1); box(.34, .28, .5, M(0x8d86b8), 0, 0, 0, g, .03); return g; });
const ROUTER = grp(-.82, 0, 1.0); cyl(.06, .08, .5, M(0x55607e), 0, .25, 0, ROUTER); box(.45, .28, .26, M(0x8d86b8), 0, .62, 0, ROUTER, .05); textPlane("ROUTER", .42, .13, 0, .62, .14, ROUTER, "#fffdf4", "#1d1a1f", 80);
const REQ = sph(.11, M(0xd83b46), 0, 0, 0, scene, false, 10);
const NONE = board(.75, .4, 280, 150, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "no server?", w / 2, h / 2 + 4, 48, "#c92a2a"); }, 0, .4, .2, scene, "");
const ZZZ = board(.85, .42, 320, 160, (g, w, h, s) => { card(g, w, h, s === "w" ? "#38a870" : "#2e3a5c"); word(g, s === "w" ? "awake!" : "Zzz\u2026", w / 2, h / 2 + 4, 66, "#fff"); }, 0, 1.72, .1, scene, "");
const BILL = board(.85, .42, 320, 160, (g, w, h, n) => { card(g, w, h, "#fffdf4"); word(g, "idle: $" + n, w / 2, h / 2 + 4, 56, "#c92a2a"); }, 0, 1.72, .1, scene, "0");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.wake, E.mistake - .2, .3) * .3, bump(t, E.mistake, E.small - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const lift = (g, at, y) => { g.visible = t > at - .1; g.position.y = y - .5 * (1 - eOut(seg(t, at - .1, at + .5))); };
  lift(HW, E.hardware, .18); lift(OS, E.system, .48); lift(BOXL, E.boxed, .78); lift(RT, E.runtime, 1.08);
  N.forEach((n, i) => pop(n, t, E.neighbours - .2 + i * .15, E.router - .3));
  FN.position.y = t < E.hardware ? 1.0 + Math.sin(t * 2) * .05 : lerp(1.0, 1.4, sm(E.hardware, E.runtime, t));
  const s = t > E.ready && t < E.quickly; const sleeping = s && t < E.wake + .7;
  FN.visible = !(t > E.ready && t < E.wake + .4); RT.scale.setScalar(1);
  if (t > E.small) FN.scale.setScalar(1 - .3 * sm(E.small, E.small + .4, t)); else FN.scale.setScalar(1);
  pop(NONE, t, E.none, E.hardware - .2); pop(ZZZ, t, E.ready - .1, E.keep - .2); ZZZ.set(sleeping ? "" : "w");
  pop(BILL, t, E.mistake, E.small - .2); BILL.set(String(Math.round(90 * sm(E.mistake, E.small - .3, t))));
  pop(ROUTER, t, E.router - .2);
  const u = (t * .9) % 1; REQ.visible = t > E.router; REQ.position.set(lerp(-.82, 0, u), lerp(.95, 1.4, u) + Math.sin(u * PI) * .35, lerp(1.0, .2, u));
  sparks(t, [[E.hardware, V(0, .3, .6)], [E.boxed, V(0, .9, .6)], [E.wake + .5, V(0, 1.5, .4)], [E.quickly, V(0, 1.5, .4)], [E.final, V(0, 1.0, .6)]]);
}

const KF = [
  { t: 0, p: push([1.4, 2.6, 6.0], [-.8, 2.0, 4.6], 0, 2.4), l: V(0, .5, 0), f: 39, g: .01 },
  { t: E.hardware - .3, p: V(0, 2.4, 6.6), l: V(0, .3, 0), f: 39, g: 1.0 },
  { t: E.boxed - .3, p: V(1.4, 2.6, 6.4), l: V(0, .4, 0), f: 40, g: 1.0 },
  { t: E.router - .3, p: V(-1.4, 2.8, 6.8), l: V(-.2, .4, .2), f: 40, g: 1.0 },
  { t: E.ready - .3, p: V(0, 2.8, 6.6), l: V(0, .7, .1), f: 40, g: 1.0 },
  { t: E.final - .3, p: push([0, 2.6, 7.0], [1.2, 3.2, 8.8], E.final - .3, END), l: V(0, .4, .1), f: 40, g: 1.2 },
];

O(tag("ONE FUNCTION, NO SERVER?"), .1, E.none - .15, TOP);
O(lab("THERE IS ONE", "yel wide"), E.none, E.hardware - .15, TOP);
O(lab("1. HARDWARE", "yel wide"), E.hardware, E.system - .15, TOP);
O(lab("2. OPERATING SYSTEM", "cyan wide"), E.system, E.boxed - .15, TOP);
O(lab("3. SEALED BOX", "yel wide"), E.boxed, E.runtime - .15, TOP);
O(lab("4. RUNTIME", "cyan wide"), E.runtime, E.router - .2, TOP);
O(lab("5. ROUTER", "yel wide"), E.router - .15, E.ready - .2, TOP);
O(mx("COLD START", "red wide"), E.ready - .1, E.keep - .2, TOP);
O(lab("KEEP IT AWAKE?", "cyan wide"), E.keep - .1, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.small - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("MAKE IT SMALL", "green wide"), E.small - .1, E.final - .2, TOP);
O(name("SERVERLESS HAS", "PLENTY OF SERVER"), E.final - .15, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
