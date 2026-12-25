// ================= ZONES: a cloud that is a building, heat, a second building, a director =================
flat(80, 80, 0xcfd8c0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd9e1ca, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const building = (label, x, col) => { const g = grp(x, 0, -.4); box(1.15, 1.25, .8, M(0xfffdf4), 0, .63, 0, g, .04); box(1.22, .12, .86, M(col), 0, 1.3, 0, g, .02); const lights = []; [-.3, .3].forEach(wx => [.45, .85].forEach(y => lights.push(box(.3, .22, .02, BASIC(0x3ddc84), wx, y, .41, g, 0, false)))); textPlane(label, .9, .18, 0, 1.55, .2, g, "#2e3a5c", "#ffffff", 80); return { g, lights }; };
const A = building("ZONE A", -.75, 0x4f8ef0), B = building("ZONE B", .75, 0x38a870);
const CLD = grp(-.75, 2.4, -.4); [[0, 0, .4], [.38, -.08, .3], [-.38, -.08, .28]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, CLD)); textPlane("the cloud", .7, .17, 0, -.02, .42, CLD, "#fffdf4", "#2e3a5c", 80);
const HEAT = [0, 1, 2, 3, 4].map(i => sph(.09, BASIC(i % 2 ? 0xff8a3d : 0xff4d4f), 0, 0, 0, scene, false, 8));
const APP = board(.6, .34, 220, 125, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "APP", w / 2, h / 2 + 4, 64, "#1d1a1f"); }, -.75, .7, .3, scene, "");
const APP2 = board(.6, .34, 220, 125, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "APP", w / 2, h / 2 + 4, 64, "#1d1a1f"); }, .75, .7, .3, scene, "");
const DBS = [-.75, .75].map(x => { const g = grp(x, 0, .55); [0, 1].forEach(k => cyl(.18, .18, .12, M(0xf2a65a), 0, .08 + k * .14, 0, g)); return g; });
const LB = grp(0, 0, 1.5); box(.9, .34, .3, M(0x8d86b8), 0, .5, 0, LB, .04); cyl(.05, .05, .35, M(0x55607e), 0, .17, 0, LB); textPlane("DIRECTOR", .75, .17, 0, .5, .16, LB, "#fffdf4", "#1d1a1f", 80);
const USERS = [0, 1, 2].map(i => { const g = grp(); sph(.11, M([0x4f8ef0, 0xd83b46, 0x38a870][i]), 0, 0, 0, g); return g; });
const SAME = board(1.1, .55, 420, 210, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "copy + copy", w / 2, 68, 52, "#1d1a1f"); word(g, "one machine", w / 2, 148, 46, "#c92a2a"); }, 0, 2.15, .3, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const hot = t > E.hot && t < E.fix - .2;
  const danger = Math.max(bump(t, E.hot, E.fix - .3, .4) * .65, bump(t, E.mistake, E.drill - .3, .4) * .4);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  CLD.visible = t < E.buildings; CLD.position.y = 2.4 + Math.sin(t * 2) * .06;
  const offA = (t > E.off && t < E.fix - .2) || (t > E.switchoff && t < E.breaks + .8);
  A.lights.forEach((l, i) => l.material = BASIC(offA ? (i % 2 ? 0x3b3848 : 0x55303a) : 0x3ddc84));
  A.g.position.x = -.75 + (hot && t < E.off ? Math.sin(t * 40) * .035 : 0);
  pop(B.g, t, E.two - .25); APP.visible = !offA; APP2.visible = false; pop(APP2, t, E.two);
  HEAT.forEach((p, i) => { const u = (t * .8 + i / 5) % 1; p.visible = hot; p.position.set(-1.1 + i * .17, 1.4 + u * 1.1, -.2); p.scale.setScalar(1 - u * .6); });
  DBS[0].visible = t > E.buildings; pop(DBS[1], t, E.database - .15);
  pop(LB, t, E.director - .2);
  USERS.forEach((u, i) => { const k = (t * .55 + i / 3) % 1; u.visible = t > E.director; const tx = t > E.healthy && (offA || t > E.switchoff) ? .75 : (i % 2 ? .75 : -.75); const half = k < .5; const q = half ? k * 2 : (k - .5) * 2; u.position.set(half ? lerp(0, 0, q) : lerp(0, tx, q), .9 + Math.sin(q * PI) * .25, half ? lerp(2.6, 1.5, q) : lerp(1.5, .3, q)); });
  pop(SAME, t, E.same - .15, E.drill - .3);
  sparks(t, [[E.off, V(-.75, 1.3, .1)], [E.two, V(.75, 1.4, .1)], [E.director, V(0, .8, 1.6)], [E.switchoff, V(-.75, 1.3, .1)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.6, 8.4], [-1.4, 2.6, 6.0], 0, 2.6), l: V(-.5, 1.4, -.2), f: 39, g: .01 },
  { t: E.buildings - .3, p: V(.4, 2.4, 6.0), l: V(-.5, 1.0, -.2), f: 39, g: 1.0 },
  { t: E.hot - .3, p: V(-1.8, 2.4, 5.6), l: V(-.6, 1.2, -.3), f: 39, g: 1.0 },
  { t: E.fix - .3, p: V(0, 3.0, 7.2), l: V(0, .9, 0), f: 41, g: 1.2 },
  { t: E.director - .3, p: V(.6, 4.0, 7.8), l: V(0, .6, .5), f: 41, g: 1.0 },
  { t: E.same - .3, p: V(0, 3.0, 7.4), l: V(0, 1.2, 0), f: 40, g: 1.0 },
  { t: E.drill - .3, p: V(-.8, 3.8, 7.8), l: V(0, .7, .4), f: 41, g: 1.0 },
  { t: E.cloud - .4, p: push([.4, 3.0, 7.6], [1.0, 4.2, 10.0], E.cloud - .4, END), l: V(0, .9, 0), f: 41, g: 1.2 },
];

O(tag("IT'S IN THE CLOUD"), .1, E.buildings - .2, TOP);
O(lab("THE CLOUD IS BUILDINGS", "yel wide"), E.buildings, E.may - .15, TOP);
O(tag("AWS, MAY 2026"), E.may, E.hot - .15, TOP);
O(mx("TOO HOT", "red wide"), E.hot, E.off - .2, TOP);
O(mx("SERVERS OFF", "red wide"), E.off - .15, E.fix - .2, TOP);
O(mk("TWO ZONES", "green wide"), E.fix, E.database - .2, TOP);
O(mk("COPY THE DATABASE", "green"), E.database - .1, E.director - .25, TOP);
O(mk("SEND TO THE HEALTHY SIDE", "green"), E.director - .15, E.same - .2, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.drill - .25, FX(540, 370), { slam: 1, rot: -6 });
O(mk("RUN A DRILL", "green wide"), E.drill - .2, E.cloud - .5, TOP);
O(name("PLAN FOR THE BUILDING", "TO FAIL"), E.cloud - .4, END + 1, TOP);
const FLASHES = [[E.hot, .35], [E.off, .45], [E.mistake, .3]];
