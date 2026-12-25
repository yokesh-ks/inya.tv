// ================= SCALE: one chip, a queue of people, batch tray, cache, router, streaming words =================
flat(80, 80, 0xcdd9d0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd8e3da, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const chip = (x, z) => { const g = grp(x, 0, z); box(.7, .18, .7, M(0x2b2733), 0, .65, 0, g, .03); for (let i = -2; i <= 2; i++) [-.39, .39].forEach(s => box(.08, .05, .05, M(0xffcf3f), s, .62, i * .12, g, 0, false)); cyl(.2, .28, .55, M(0x55607e), 0, .28, 0, g); textPlane("CHIP", .5, .2, 0, .9, .2, g, "#fffdf4", "#1d1a1f", 100); return g; };
const MAIN = chip(0, -.8), L = chip(-1.0, -.6), R = chip(1.0, -.6);
const COL = [0x4f8ef0, 0xd83b46, 0x38a870, 0xf2a65a, 0x8d86b8];
const PEOPLE = Array.from({ length: 20 }, (_, i) => { const g = grp((i % 5 - 2) * .42, 0, .35 + Math.floor(i / 5) * .45); cyl(.09, .11, .3, M(COL[(i * 3) % 5]), 0, .17, 0, g); sph(.1, M(0xf2c29a), 0, .43, 0, g); return g; });
const COUNT = board(1.15, .42, 440, 160, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "queue " + s, w / 2, h / 2 + 4, 48, "#c92a2a"); }, -.1, 2.15, .1, scene, "0");
const PRICE = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "$$$$$$", w / 2, h / 2 + 4, 76, "#c92a2a"); }, -.1, 2.15, .1, scene, "");
const Qs = Array.from({ length: 8 }, (_, i) => sph(.09, M(COL[i % 5]), 0, 0, 0, scene, false, 8));
const CACHE = board(.85, .5, 320, 190, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "\u26A1 cache", w / 2, h / 2 + 4, 60, "#ffcf3f"); }, -.55, 1.75, 0, scene, "");
const ROUTER = grp(0, 0, .0); box(.5, .3, .3, M(0x8d86b8), 0, 1.2, 0, ROUTER, .06); textPlane("ROUTER", .48, .14, 0, 1.2, .17, ROUTER, "#fffdf4", "#1d1a1f", 90);
const SMALL = textPlane("small model", .7, .18, 1.0, 1.35, -.4, scene, "#38a870", "#ffffff", 80);
const WORDS = board(1.15, .8, 430, 300, (g, w, h, n) => { card(g, w, h, "#fffdf4"); const l = ["Sure!", "Here is", "how it", "works\u2026"]; l.slice(0, +n).forEach((s, i) => word(g, s, w / 2, 50 + i * 66, 48, "#1d1a1f")); }, -.05, 2.0, .2, scene, "0");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.line, E.batch - .2, .4) * .5, bump(t, E.mistake, E.stream - .2, .3) * .45);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const clear = sm(E.batch, E.router, t);
  PEOPLE.forEach((p, i) => { const at = i === 0 ? 0 : E.million - .2 + i * .05; const gone = t > E.batch + .5 && i > 19 - Math.floor(clear * 14); pop(p, t, at, END + 2); if (gone) p.visible = false; p.position.y = Math.max(0, Math.sin(t * 3 + i)) * .03; });
  pop(COUNT, t, E.line - .15, E.buy - .2); COUNT.set(String(Math.round(999999 * sm(E.million, E.buy, t))).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
  pop(PRICE, t, E.buy - .1, E.batch - .2);
  Qs.forEach((q, i) => { const u = (t * .8 + i / 8) % 1; const batched = t > E.batch && t < E.stream; q.visible = batched; const tgt = t > E.router ? [-1.0, 0, 1.0][i % 3] : 0; const from = t > E.router ? 0 : (i % 4 - 1.5) * .12; const fy = t > E.router ? 1.25 : 1.6 + (i % 2) * .18; q.position.set(lerp(from, tgt, u), lerp(fy, .85, u) + Math.sin(u * PI) * .3, lerp(t > E.router ? 0 : .8, -.7, u)); });
  pop(CACHE, t, E.cache - .15, E.router - .2);
  pop(ROUTER, t, E.router - .15, E.stream - .2); pop(L, t, E.router - .1); pop(R, t, E.router); SMALL.visible = t > E.smaller - .1 && t < E.enough;
  pop(WORDS, t, E.stream - .15, E.all - .2); WORDS.set(String(Math.min(4, Math.floor(Math.max(0, t - E.stream) * 2.2))));
  sparks(t, [[E.batch, V(0, 1.0, -.4)], [E.cache, V(-.55, 1.8, .2)], [E.router, V(0, 1.3, .3)], [E.stream, V(0, 1.9, .4)], [E.all, V(0, 1.2, .3)]]);
}

const KF = [
  { t: 0, p: push([1.4, 2.6, 6.4], [-.5, 1.8, 4.4], 0, 2.4), l: V(0, .7, -.3), f: 39, g: .01 },
  { t: E.million - .3, p: V(.6, 3.8, 7.6), l: V(0, 1.0, .5), f: 41, g: 1.2 },
  { t: E.batch - .3, p: V(-.8, 3.4, 7.0), l: V(0, 1.0, 0), f: 40, g: 1.0 },
  { t: E.router - .3, p: V(0, 4.0, 7.6), l: V(0, .9, 0), f: 41, g: 1.0 },
  { t: E.mistake - .8, p: V(.8, 3.2, 7.0), l: V(0, 1.2, 0), f: 41, g: 1.0 },
  { t: E.stream - .3, p: V(0, 2.8, 6.8), l: V(0, 1.4, 0), f: 40, g: 1.0 },
  { t: E.all - .3, p: push([0, 3.8, 8.0], [1.4, 4.4, 9.6], E.all - .3, END), l: V(0, .9, 0), f: 41, g: 1.2 },
];

O(tag("ONE CHIP, ONE PERSON"), .1, E.million - .15, TOP);
O(mx("THE LINE GROWS", "red wide"), E.million, E.buy - .2, TOP);
O(mx("TOO EXPENSIVE", "red wide"), E.buy, E.batch - .2, TOP);
O(lab("1. BATCH", "yel wide"), E.batch - .1, E.cache - .25, TOP);
O(lab("2. CACHE", "cyan wide"), E.cache - .2, E.router - .25, TOP);
O(lab("3. ROUTE", "yel wide"), E.router - .2, E.enough - .15, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.stream - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("4. STREAM IT", "green wide"), E.stream - .1, E.all - .2, TOP);
O(name("ONE CHATBOT,", "MILLIONS OF CHATS"), E.all - .15, END + 1, TOP);
const FLASHES = [[E.line, .35], [E.mistake, .35]];
