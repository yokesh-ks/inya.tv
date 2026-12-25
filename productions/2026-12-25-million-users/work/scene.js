// ================= MILLION USERS: one server grows into a small city =================
flat(80, 80, 0xb9d3a8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc4dcb3, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const server = (x, z, label) => { const g = grp(x, 0, z); box(.55, .95, .45, M(0x55607e), 0, .48, 0, g, .04); [0, 1, 2].forEach(k => { box(.4, .07, .02, M(0x2b2733), 0, .28 + k * .22, .235, g, 0, false); sph(.025, BASIC(0x6ff0c0), .14, .28 + k * .22, .26, g, false, 8); }); if (label) textPlane(label, .6, .15, 0, 1.1, .1, g, "#2e3a5c", "#ffffff", 90); return g; };
const drum = (x, z, col, label) => { const g = grp(x, 0, z); [0, 1, 2].forEach(k => cyl(.3, .3, .2, M(col), 0, .14 + k * .23, 0, g)); if (label) textPlane(label, .62, .15, 0, 1.22, .15, g, "#fffdf4", "#1d1a1f", 90); return g; };
const APP = server(0, 0, "SERVER"), MORE = [server(-.75, 0, ""), server(.75, 0, "")];
const DB = drum(0, -1.25, 0xf2a65a, "DATABASE");
const LB = grp(0, 0, .85); box(1.5, .2, .24, M(0x8d86b8), 0, .62, 0, LB, .03); cyl(.05, .05, .55, M(0x8b90a0), 0, .28, 0, LB); textPlane("LOAD BALANCER", 1.3, .17, 0, .63, .14, LB, "#8d86b8", "#ffffff", 80);
const CACHE = grp(1.25, 0, -.85); box(.62, .42, .4, M(0xffcf3f), 0, .24, 0, CACHE, .04); textPlane("CACHE", .5, .16, 0, .25, .21, CACHE, "#fffdf4", "#1d1a1f", 120);
const QUEUE = grp(-1.5, 0, -.5); box(.95, .06, .34, M(0x55536a), 0, .3, 0, QUEUE, .01); textPlane("QUEUE", .55, .16, 0, .9, 0, QUEUE, "#2e3a5c", "#ffffff", 110);
const MAILS = [0, 1, 2, 3].map(i => { const g = grp(0, .42, 0, QUEUE); box(.17, .11, .03, M(0xfffdf4), 0, 0, 0, g, .005); box(.12, .012, .034, M(0xd83b46), 0, .015, 0, g, 0, false); return g; });
const REPS = [drum(-.85, -1.7, 0x6fb1f5, "COPY"), drum(.85, -1.7, 0x6fb1f5, "COPY")];
const SHARDS = [["A-H", -.8], ["I-P", 0], ["Q-Z", .8]].map(([n, x]) => drum(x, -1.25, 0x38a870, n));

// visitors: ten friends, then a crowd
const SHIRTS = [0x4f8ef0, 0xd83b46, 0x38a870, 0xf2a65a, 0x8d86b8, 0x3b3848];
const CROWD = Array.from({ length: 27 }, (_, i) => { const row = Math.floor(i / 9), col = i % 9; const g = grp((col - 4) * .34 + (row % 2) * .16, 0, 2.15 + row * .4); const p = person(SHIRTS[i % 6], g, i % 3 ? 0x4a3428 : 0x1d1a1f); g.scale.setScalar(.4); g.rotation.y = PI; return { g, p }; });
const POST = board(.9, .62, 360, 250, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "your app", w / 2, 55, 40, "#1d1a1f"); word(g, "\u2665 999k", w / 2, 135, 60, "#d83b46"); word(g, "shared", w / 2, 208, 32, "#6b5a4a"); }, 0, 1.75, .6, scene, "");
const METER = board(1.15, .8, 440, 300, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "MEASURE FIRST", w / 2, 50, 40, "#1d1a1f"); [["servers", 90, "#e5484d"], ["database", 45, "#38a870"], ["queue", 20, "#38a870"]].forEach(([n, v, c], i) => { word(g, n, 110, 118 + i * 65, 34, "#6b5a4a"); g.fillStyle = c; g.fillRect(205, 98 + i * 65, v * 2.2, 38); }); }, 0, 2.2, .6, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.viral, E.more, .4) * .5, bump(t, E.busy, E.add, .3) * .5, bump(t, E.mistake, E.measure - .2, .4) * .45);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const early = t < E.again;
  APP.position.x = t > E.busy && t < E.add ? Math.sin(t * 45) * .045 : 0;
  MORE.forEach((s, i) => pop(s, t, E.more - .1 + i * .18, E.again - .1));
  pop(LB, t, E.balancer - .2, E.again - .1);
  DB.visible = t < E.shard || !early;
  DB.position.x = t > E.slow && t < E.cache ? Math.sin(t * 40) * .03 : 0;
  pop(CACHE, t, E.cache - .15, E.again - .1);
  pop(QUEUE, t, E.queue - .2, E.again - .1); MAILS.forEach((m, i) => m.position.x = ((t * .35 + i * .25) % 1) * .8 - .4);
  REPS.forEach((r, i) => pop(r, t, E.copies - .1 + i * .2, E.split - .2));
  SHARDS.forEach((s, i) => { s.visible = false; pop(s, t, E.split - .1 + i * .2, E.again - .1); });

  CROWD.forEach((c, i) => { const at = i < 10 ? E.ten - .6 + i * .07 : E.million - .2 + (i - 10) * .045; pop(c.g, t, at, E.again - .1 + (i % 5) * .05); if (i < 10 && !early) { c.g.visible = true; c.g.scale.setScalar(.4); } c.g.position.y = Math.abs(Math.sin(t * 5 + i)) * (t > E.viral && t < E.busy ? .12 : .03); });
  pop(POST, t, E.viral - .2, E.busy - .2); POST.rotation.z = Math.sin(t * 6) * .08;
  pop(METER, t, E.measure - .15, E.again - .2);
  sparks(t, [[E.viral, V(0, 2.3, .7)], [E.balancer, V(0, .7, 1)], [E.cache, V(1.25, .5, -.6)], [E.shard, V(0, .8, -1)], [E.again, V(0, 1, .3)]]);
}

const KF = [
  { t: 0, p: push([2.6, 4.2, 9], [1.0, 2.2, 5.4], 0, 2.6), l: V(0, .7, .4), f: 40, g: .01 },
  { t: E.viral - .3, p: V(0, 3.0, 7.6), l: V(0, 1.1, .6), f: 40, g: 1.2 },
  { t: E.busy - .3, p: push([.9, 1.9, 4.4], [.6, 1.7, 3.8], E.busy, E.add), l: V(0, .7, 0), f: 37, g: .9 },
  { t: E.add - .3, p: V(-1.4, 3.2, 6.8), l: V(0, .6, .5), f: 40, g: 1.1 },
  { t: E.dbslow - .3, p: V(1.3, 3.0, 5.4), l: V(0, .5, -.9), f: 39, g: 1.1 },
  { t: E.popular - .3, p: V(2.9, 2.6, 4.6), l: V(.6, .5, -.8), f: 38, g: 1.0 },
  { t: E.jobs - .3, p: V(-3.0, 2.8, 4.8), l: V(-.8, .5, -.5), f: 39, g: 1.2 },
  { t: E.readers - .3, p: V(.4, 4.2, 5.8), l: V(0, .4, -1.3), f: 39, g: 1.2 },
  { t: E.writes - .3, p: V(-.8, 3.6, 5.2), l: V(0, .4, -1.2), f: 39, g: 1.0 },
  { t: E.mistake - .3, p: orbit([0, 4.4, 8.6], E.mistake, 1.6), l: V(0, .5, 0), f: 42, g: 1.2 },
  { t: E.measure - .3, p: V(.5, 2.8, 6.4), l: V(0, 1.4, .2), f: 39, g: 1.0 },
  { t: E.again - .3, p: push([.8, 2.0, 4.8], [1.8, 3.8, 8.6], E.again, END), l: V(0, .7, .3), f: 39, g: 1.2 },
];

O(tag("ONE SERVER"), .1, E.ten - .15, TOP);
O(lab("10 FRIENDS", "cyan wide"), E.ten, E.viral - .15, TOP);
O(stamp("GOES VIRAL"), E.viral, E.million - .1, FX(540, 370), { slam: 1, rot: -6 });
O(badge("1,000,000", "VISITORS"), E.million, E.busy - .15, TOP);
O(mx("TOO BUSY TO ANSWER", "red"), E.busy, E.add - .15, TOP);
O(mk("MORE SERVERS", "green wide"), E.add, E.balancer - .15, TOP);
O(mk("LOAD BALANCER", "green"), E.balancer, E.dbslow - .2, TOP);
O(mx("DATABASE IS SLOW", "red"), E.dbslow, E.popular - .15, TOP);
O(mk("CACHE", "green wide"), E.cache - .2, E.jobs - .15, TOP);
O(lab("SLOW JOBS?", "yel wide"), E.jobs, E.queue - .15, TOP);
O(mk("QUEUE", "green wide"), E.queue, E.readers - .2, TOP);
O(mk("READ REPLICAS", "green"), E.copies, E.writes - .15, TOP);
O(lab("TOO MANY WRITES", "red wide"), E.writes, E.split - .15, TOP);
O(mk("SHARDING", "green wide"), E.split, E.mistake - .15, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.extra - .15, FX(540, 370), { slam: 1, rot: 6 });
O(mx("MORE TO BREAK", "red"), E.extra, E.measure - .15, TOP);
O(mk("MEASURE FIRST", "green"), E.measure, E.full - .15, TOP);
O(lab("FIX WHAT'S FULL", "yel wide"), E.full, E.again - .15, TOP);
O(tag("ONE SERVER"), E.again, E.numbers - .15, TOP);
O(name("KEEP IT SIMPLE", "UNTIL THE NUMBERS SAY"), E.numbers - .1, END + 1, TOP);
const FLASHES = [[E.viral, .35], [E.busy, .3], [E.mistake, .3]];
