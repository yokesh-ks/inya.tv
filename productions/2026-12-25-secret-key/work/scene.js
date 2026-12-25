// ================= KEY: a web page, a key in it, a bot, a bill, a server in the middle =================
flat(80, 80, 0xbfd3d3, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc9dcdc, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const SITE = board(1.15, .85, 440, 325, (g, w, h, st) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#2e3a5c"; g.fillRect(14, 14, w - 28, 52); word(g, "yourapp.com", w / 2, 42, 30, "#fff"); if (st === "1") { word(g, "no key here", w / 2, 190, 52, "#14663a"); } else { word(g, "key =", w / 2, 150, 46, "#1d1a1f"); word(g, "sk-9f3\u2026", w / 2, 225, 56, "#c92a2a"); } }, -.6, 1.05, .2, scene, "0");
const KEY = () => { const g = grp(); cyl(.12, .12, .06, M(0xffcf3f), 0, 0, 0, g).rotation.x = PI / 2; box(.3, .07, .05, M(0xffcf3f), .22, 0, 0, g, .005); box(.06, .12, .05, M(0xffcf3f), .34, -.07, 0, g, 0); return g; };
const K = KEY(); const K2 = KEY();
const AI = grp(.95, 0, -.8); box(.8, .8, .6, M(0x8d86b8), 0, .5, 0, AI, .12); textPlane("AI", .5, .3, 0, .52, .32, AI, "#fffdf4", "#1d1a1f", 130);
const BOT = grp(1.4, 0, .9); BOT.rotation.y = -.5; cyl(.13, .17, .45, M(0x55607e), 0, .45, 0, BOT); box(.48, .36, .34, M(0x3b3848), 0, .9, 0, BOT, .07); [-.09, .09].forEach(x => sph(.045, BASIC(0xff4d4f), x, .92, .19, BOT, false, 8));
const BILL = board(.95, .7, 360, 265, (g, w, h, n) => { card(g, w, h, "#fffdf4"); word(g, "BILL", w / 2, 65, 50, "#1d1a1f"); word(g, "$" + n, w / 2, 170, 86, "#c92a2a"); }, .15, 2.0, .5, scene, "0");
const COINS = Array.from({ length: 8 }, () => cyl(.08, .08, .03, M(0xffcf3f), 0, 0, 0, scene));
const SERVER = grp(.1, 0, -.1); box(.62, .85, .5, M(0x55607e), 0, .43, 0, SERVER, .05); [0, 1].forEach(k => box(.4, .05, .03, M(0x2b2733), 0, .3 + k * .2, .26, SERVER, 0, false)); textPlane("YOUR SERVER", .8, .17, 0, 1.05, .2, SERVER, "#38a870", "#ffffff", 80);
const DOTS = [0, 1, 2].map(() => sph(.07, M(0x4f8ef0), 0, 0, 0, scene, false, 8));
const CAP = board(1.05, .5, 400, 190, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "cap + limits", w / 2, h / 2 + 4, 44, "#fff"); }, -.1, 2.1, .4, scene, "");
const NEWK = board(.95, .45, 360, 170, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "\u21BB new key", w / 2, h / 2 + 4, 58, "#1d1a1f"); }, -.1, 2.1, .4, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.bots, E.keep - .3, .4) * .6, bump(t, E.mistake, E.cap - .3, .4) * .4);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const fixed = t > E.keep - .2;
  const drop = eOut(seg(t, E.paste, E.paste + .7)); K.visible = t > E.paste - .1 && t < E.replace; const steal = sm(E.finds, E.finds + .7, t);
  if (!fixed) K.position.set(lerp(-.75, 1.2, steal), lerp(lerp(2.3, 1.15, drop), 1.35, steal) + Math.sin(t * 3) * .03, lerp(.35, 1.1, steal)); else { const m = sm(E.keep - .2, E.keep + .7, t); K.position.set(lerp(-.75, .0, m), .7 + Math.sin(m * PI) * .7, lerp(.35, .4, m)); }
  K2.visible = t > E.replace; K2.position.set(.0, .7, .4); K2.scale.setScalar(1 + bump(t, E.replace, E.replace + .8, .2) * .8);
  SITE.set(t > E.keep + .5 ? "1" : "0"); SITE.position.x = lerp(-.6, -.78, sm(E.keep - .2, E.keep + .5, t));
  SITE.scale.setScalar(1 + bump(t, E.visitor, E.visitor + .8, .2) * .12);
  pop(BOT, t, E.bots - .2, E.keep - .2);
  COINS.forEach((c, i) => { const u = (t * 1.1 + i / 8) % 1; c.visible = t > E.spending && t < E.keep - .2; c.position.set(lerp(1.0, 1.4, u), .9 + Math.sin(u * PI) * 1.0, lerp(-.8, .9, u)); c.rotation.x = t * 6 + i; });
  pop(BILL, t, E.bill - .5, E.keep - .2); BILL.set(String(Math.round(4280 * sm(E.bill - .4, E.bill + .5, t))));
  pop(SERVER, t, E.keep - .2);
  DOTS.forEach((d, i) => { const u = (t * .7 + i / 3) % 1; d.visible = t > E.asks; const first = u < .5, q = first ? u * 2 : (u - .5) * 2; d.position.set(first ? lerp(-1.0, .1, q) : lerp(.1, .95, q), 1.05 + Math.sin(q * PI) * .35, first ? lerp(.3, .1, q) : lerp(.1, -.7, q)); });
  pop(CAP, t, E.cap - .15, E.replace - .9); pop(NEWK, t, E.replace - .8, E.secret - .5);
  sparks(t, [[E.paste + .6, V(-.65, 1.2, .4)], [E.finds + .6, V(1.2, 1.3, 1.1)], [E.keep + .6, V(0, .9, .4)], [E.replace, V(0, .8, .5)]]);
}

const KF = [
  { t: 0, p: push([2.2, 3.4, 8.2], [-.9, 2.0, 5.2], 0, 2.6), l: V(-.4, 1.1, .1), f: 39, g: .01 },
  { t: E.visitor - .3, p: V(.6, 2.4, 6.0), l: V(-.3, 1.1, .1), f: 39, g: 1.0 },
  { t: E.bots - .3, p: V(-.4, 2.8, 7.2), l: V(.4, 1.0, .2), f: 40, g: 1.0 },
  { t: E.bill - .6, p: V(.4, 2.6, 6.4), l: V(.15, 1.5, .3), f: 39, g: 1.0 },
  { t: E.keep - .3, p: V(0, 3.2, 7.2), l: V(.1, .9, 0), f: 40, g: 1.2 },
  { t: E.mistake - .5, p: V(-1.0, 2.6, 6.4), l: V(-.1, 1.0, 0), f: 39, g: 1.0 },
  { t: E.cap - .3, p: V(.6, 2.8, 6.8), l: V(0, 1.3, 0), f: 40, g: 1.0 },
  { t: E.secret - .9, p: push([.2, 2.8, 6.8], [1.0, 3.8, 9.6], E.secret - .9, END), l: V(0, 1.1, 0), f: 40, g: 1.2 },
];

O(tag("CALLING AN AI? PASTE THE KEY"), .1, E.works - .15, TOP);
O(mk("IT WORKS", "green wide"), E.works, E.visitor - .2, TOP);
O(lab("SENT TO EVERY VISITOR", "yel wide"), E.visitor, E.anyone - .15, TOP);
O(mx("ANYONE CAN READ IT", "red wide"), E.anyone, E.bots - .15, TOP);
O(mx("A BOT FINDS IT", "red wide"), E.bots, E.bill - .6, TOP);
O(stamp("THE BILL"), E.bill - .4, E.keep - .3, FX(540, 370), { slam: 1, rot: -6 });
O(mk("KEY ON YOUR SERVER", "green wide"), E.keep - .2, E.hiding - .2, TOP);
O(lab("HIDE IT IN A VARIABLE?", "cyan wide"), E.hiding, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.cap - .25, FX(540, 370), { slam: 1, rot: 6 });
O(mk("SET A CAP", "green wide"), E.cap - .2, E.replace - .9, TOP);
O(mk("REPLACE LEAKED KEYS", "green wide"), E.replace - .8, E.secret - 1.0, TOP);
O(name("IN YOUR WEBSITE =", "NOT SECRET"), E.secret - .9, END + 1, TOP);
const FLASHES = [[E.finds + .6, .35], [E.bill, .35], [E.mistake, .3]];
