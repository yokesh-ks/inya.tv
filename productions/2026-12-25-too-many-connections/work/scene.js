// ================= POOL: a database, visitors with their own lines, a pooler, a slow query, a read copy =================
flat(80, 80, 0xd6cfc6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe0dad2, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const db = (x, col, label) => { const g = grp(x, 0, -1.1); [0, 1, 2].forEach(k => cyl(.48, .48, .3, M(col), 0, .2 + k * .34, 0, g)); textPlane(label, .7, .18, 0, 1.28, .2, g, "#fffdf4", "#1d1a1f", 90); return g; };
const DB = db(0, 0xf2a65a, "DATABASE"); const COPY = db(1.05, 0x8d86b8, "READ COPY");
const COL = [0x4f8ef0, 0xd83b46, 0x38a870, 0xf2a65a, 0x8d86b8];
const PEOPLE = Array.from({ length: 18 }, (_, i) => { const x = (i % 6 - 2.5) * .36, z = .8 + Math.floor(i / 6) * .45; const g = grp(x, 0, z); cyl(.09, .11, .3, M(COL[(i * 2) % 5]), 0, .17, 0, g); sph(.1, M(0xf2c29a), 0, .43, 0, g); const line = box(.025, .025, 1, BASIC(COL[(i * 2) % 5]), 0, 0, 0, scene, 0, false); return { g, line, x, z }; });
const connect = (m, a, b) => { m.position.copy(a).add(b).multiplyScalar(.5); m.lookAt(b); m.scale.z = a.distanceTo(b); };
const POOL = grp(0, 0, -.1); box(.95, .32, .35, M(0x38a870), 0, .75, 0, POOL, .06); cyl(.08, .1, .6, M(0x55607e), 0, .3, 0, POOL); textPlane("POOLER", .6, .18, 0, .75, .2, POOL, "#fffdf4", "#1d1a1f", 90);
const FEW = [-.3, 0, .3].map(x => { const m = box(.05, .05, 1, BASIC(0x1d1a1f), 0, 0, 0, scene, 0, false); connect(m, V(x, .75, -.2), V(x * .7, .6, -.95)); return m; });
const ERR = board(1.0, .46, 380, 175, (g, w, h) => { card(g, w, h, "#e5484d"); word(g, "too many", w / 2, 58, 52, "#fff"); word(g, "connections", w / 2, 122, 52, "#fff"); }, -.1, 2.15, .1, scene, "");
const MEM = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "memory full", w / 2, h / 2 + 4, 52, "#c92a2a"); }, -.1, 2.15, .1, scene, "");
const SLOW = board(.95, .42, 360, 160, (g, w, h, s) => { card(g, w, h, s === "ok" ? "#38a870" : "#ffcf3f"); word(g, s === "ok" ? "query: fast" : "\u23F3 slow query", w / 2, h / 2 + 4, 48, s === "ok" ? "#fff" : "#1d1a1f"); }, -.1, 2.15, .1, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.launch, E.pooler - .2, .4) * .55, bump(t, E.mistake, E.fix - .2, .3) * .45);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const pooled = t > E.pooler;
  PEOPLE.forEach((p, i) => { const first = i % 6 === 2 || i === 3; const at = first ? (i === 2 ? 0 : .3 + i * .05) : E.launch - .1 + i * .05; pop(p.g, t, at, END + 2); p.line.visible = p.g.visible && t > at + .2 && (i < 12 || pooled); const to = pooled ? V((i % 6 - 2.5) * .12, .75, 0) : V((i % 6 - 2.5) * .12, .7, -.7); connect(p.line, V(p.x, .5, p.z), to); p.line.material.color.setHex(!pooled && t > E.errors && i >= 12 ? 0xd83b46 : COL[(i * 2) % 5]); p.g.position.y = !pooled && t > E.errors && i >= 12 ? Math.abs(Math.sin(t * 6 + i)) * .08 : 0; });
  pop(ERR, t, E.errors - .15, E.raise - .2); pop(MEM, t, E.memory - .15, E.pooler - .2);
  pop(POOL, t, E.pooler - .15); FEW.forEach(m => m.visible = pooled);
  pop(SLOW, t, E.query - .15, E.readers - .2); SLOW.set(t > E.fix + .6 ? "ok" : "");
  pop(COPY, t, E.copy - .2);
  sparks(t, [[E.launch, V(0, 1.0, 1.0)], [E.pooler, V(0, .9, .2)], [E.fix + .6, V(0, 2.0, .3)], [E.copy, V(1.05, 1.0, -.5)], [E.share, V(0, 1.2, .3)]]);
}

const KF = [
  { t: 0, p: push([1.4, 2.8, 6.6], [-.6, 2.2, 5.0], 0, 2.4), l: V(0, .8, -.1), f: 39, g: .01 },
  { t: E.launch - .3, p: V(.8, 3.8, 7.4), l: V(0, 1.0, 0), f: 41, g: 1.2 },
  { t: E.pooler - .3, p: V(-1.2, 3.4, 7.0), l: V(0, .9, 0), f: 40, g: 1.0 },
  { t: E.mistake - .8, p: V(0, 3.4, 7.2), l: V(0, 1.2, 0), f: 41, g: 1.0 },
  { t: E.readers - .3, p: V(1.2, 3.6, 7.4), l: V(.3, .9, -.2), f: 41, g: 1.0 },
  { t: E.share - .3, p: push([.6, 3.8, 7.8], [1.6, 4.4, 9.4], E.share - .3, END), l: V(.1, .8, 0), f: 41, g: 1.2 },
];

O(tag("ONE LINE PER VISITOR"), .1, E.ten - .15, TOP);
O(mk("10 VISITORS: FINE", "green wide"), E.ten, E.launch - .2, TOP);
O(mx("EVERY LINE IS USED", "red wide"), E.launch, E.raise - .2, TOP);
O(mx("RAISE THE LIMIT?", "red wide"), E.raise - .1, E.pooler - .2, TOP);
O(mk("SHARE A FEW LINES", "green"), E.pooler - .1, E.still - .2, TOP);
O(lab("STILL SLOW?", "cyan wide"), E.still - .1, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.fix - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("FIX THE QUERY", "green wide"), E.fix - .1, E.readers - .2, TOP);
O(mk("ADD A READ COPY", "green wide"), E.readers - .1, E.share - .2, TOP);
O(name("SHARE, SHORTEN,", "COPY FOR READS"), E.share - .15, END + 1, TOP);
const FLASHES = [[E.errors, .4], [E.mistake, .35]];
