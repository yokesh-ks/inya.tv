// ================= SEARCH: a pile of books, pieces, a cloud of dots, a question, a ranker, an answer =================
flat(80, 80, 0xd8d2bf, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe2ddca, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const COLS = [0x4f8ef0, 0xd83b46, 0x38a870, 0xf2a65a, 0x8d86b8];
const BOOKS = grp(-.3, 0, .1); BOOKS.scale.set(.8, .8, .8); for (let i = 0; i < 9; i++) box(.75 - (i % 3) * .05, .17, .5, M(COLS[i % 5]), Math.sin(i * 2) * .07, .09 + i * .18, 0, BOOKS, .02);
const CHAT = board(.85, .65, 320, 245, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "chat", w / 2, 55, 40, "#1d1a1f"); word(g, s === "x" ? "too big \u2715" : "\u2026", w / 2, 150, 52, "#c92a2a"); }, .6, 1.0, .2, scene, "");
const PIECES = Array.from({ length: 24 }, (_, i) => { const g = box(.2, .24, .03, M(0xfffdf4), 0, 0, 0, scene, .005); box(.13, .02, .01, M(COLS[i % 5]), 0, .05, .02, g, 0, false); box(.13, .02, .01, M(0x999999), 0, -.02, .02, g, 0, false); return g; });
const DOTS = Array.from({ length: 24 }, (_, i) => sph(.085, M(COLS[i % 5]), 0, 0, 0, scene, false, 10));
const CENTERS = [[-.75, 1.9, -.4], [.7, 2.0, -.5], [-.7, .8, .2], [.75, .85, .1], [0, 1.45, -.2]];
const Q = sph(.14, BASIC(0xffcf3f), 0, 0, 0, scene, false, 12); const QT = board(.75, .3, 280, 112, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "question", w / 2, h / 2 + 3, 50, "#1d1a1f"); }, 0, 2.5, .3, scene, "");
const RANK = board(1.0, .9, 380, 340, (g, w, h, s) => { card(g, w, h, "#2e3a5c"); (s === "s" ? ["\u2605 page 81", "page 12", "page 40"] : ["page 12", "page 81", "page 40"]).forEach((l, i) => word(g, l, w / 2, 70 + i * 100, 52, s === "s" && !i ? "#ffcf3f" : "#fff")); }, -.45, 1.3, .7, scene, "");
const AI = grp(.72, 0, .7); box(.55, .55, .45, M(0x8d86b8), 0, .7, 0, AI, .1); cyl(.1, .15, .4, M(0x55607e), 0, .22, 0, AI); [-.12, .12].forEach(x => sph(.05, BASIC(0x6ff0c0), x, .76, .24, AI, false, 8));
const PAGE = grp(); box(.3, .38, .04, M(0xfffdf4), 0, 0, 0, PAGE, .01); textPlane("81", .22, .18, 0, 0, .03, PAGE, "#fffdf4", "#1d1a1f", 110);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.fit, E.cut - .2, .3) * .4, bump(t, E.mistake, E.second - .3, .4) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  BOOKS.visible = t < E.cut + .3; BOOKS.scale.setScalar(.8 * (1 - .8 * sm(E.cut, E.cut + .3, t)));
  pop(CHAT, t, .2, E.cut - .2); CHAT.set(t > E.fit ? "x" : ""); CHAT.position.x = .6 + (t > E.fit && t < E.fit + .5 ? Math.sin(t * 50) * .05 : 0);
  const gone = t > E.rank - .3;
  PIECES.forEach((p, i) => { const k = eOut(seg(t, E.cut + i * .02, E.cut + .8 + i * .02)); p.visible = t > E.cut + i * .02 && t < E.numbers + i * .03; p.position.set(lerp(-.6, -1.0 + (i % 6) * .4, k), lerp(1.0, .5 + Math.floor(i / 6) * .42, k) + Math.sin(k * PI) * .3, .5); });
  DOTS.forEach((d, i) => { const c = CENTERS[i % 5]; const k = sm(E.similar - .2, E.similar + .9, t); d.visible = t > E.numbers + i * .03 && !gone; const sx = -1.0 + (i % 6) * .4, sy = .5 + Math.floor(i / 6) * .42; d.position.set(lerp(sx, c[0] + Math.sin(i * 7) * .25, k), lerp(sy, c[1] + Math.cos(i * 5) * .22, k) + Math.sin(t * 2 + i) * .02, lerp(.5, c[2], k)); d.scale.setScalar(t > E.nearest && i % 5 === 4 ? 1.6 + Math.sin(t * 7) * .2 : 1); });
  const qk = eOut(seg(t, E.question, E.nearest)); Q.visible = t > E.question && !gone; Q.position.set(0, lerp(2.5, 1.5, qk), lerp(.3, .1, qk)); QT.visible = t > E.question && t < E.nearest - .1;
  pop(RANK, t, E.rank - .2, E.answer - .9); RANK.set(t > E.best ? "s" : "");
  pop(AI, t, E.only - .2); const fly = sm(E.only, E.only + .9, t); PAGE.visible = t > E.only - .1; PAGE.position.set(lerp(-.6, .72, fly), lerp(1.3, 1.35, fly) + Math.sin(fly * PI) * .6, .95);
  sparks(t, [[E.cut, V(-.6, 1.0, .7)], [E.nearest, V(0, 1.45, .2)], [E.best, V(-.45, 1.6, .9)], [E.only + .9, V(.72, 1.2, 1.0)], [E.finds, V(0, 1.3, .8)]]);
}

const KF = [
  { t: 0, p: push([1.6, 2.8, 7.0], [-.5, 1.9, 5.2], 0, 2.6), l: V(0, 1.1, .2), f: 39, g: .01 },
  { t: E.cut - .3, p: V(0, 2.8, 6.8), l: V(0, 1.1, .3), f: 40, g: 1.0 },
  { t: E.similar - .3, p: V(1.0, 2.6, 6.8), l: V(0, 1.4, -.2), f: 40, g: 1.2 },
  { t: E.question - .3, p: V(-.6, 2.6, 6.6), l: V(0, 1.5, 0), f: 40, g: 1.0 },
  { t: E.mistake - .8, p: V(.2, 2.8, 6.6), l: V(0, 1.4, 0), f: 40, g: 1.0 },
  { t: E.rank - .5, p: V(-.4, 2.4, 6.4), l: V(-.2, 1.2, .5), f: 40, g: 1.0 },
  { t: E.only - .3, p: V(.6, 2.6, 6.6), l: V(.1, 1.1, .6), f: 40, g: 1.0 },
  { t: E.finds - 1.5, p: push([.4, 2.6, 6.6], [1.2, 3.4, 9.0], E.finds - 1.5, END), l: V(0, 1.1, .4), f: 40, g: 1.2 },
];

O(tag("YOUR WHOLE LIBRARY, IN CHAT?"), .1, E.fit - .15, TOP);
O(mx("TOO BIG, TOO PRICEY", "red wide"), E.fit, E.cut - .2, TOP);
O(lab("1. CUT IT UP", "yel wide"), E.cut, E.numbers - .2, TOP);
O(lab("2. MEANING = NUMBERS", "cyan wide"), E.numbers - .1, E.question - .2, TOP);
O(lab("3. SEARCH NEARBY", "yel wide"), E.question - .1, E.close - .2, TOP);
O(mx("CLOSE \u2260 CORRECT", "red wide"), E.close, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.second - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("4. RANK AGAIN", "green wide"), E.second - .1, E.only - .2, TOP);
O(mk("5. ANSWER FROM IT", "green wide"), E.only - .1, E.finds - 1.6, TOP);
O(name("THAT IS HOW AI", "FINDS ONE PAGE"), E.finds - 1.5, END + 1, TOP);
const FLASHES = [[E.fit, .35], [E.mistake, .35]];
