// ================= MEMORY: your laptop, the factory belt, the AI data centre =================
flat(80, 80, 0xd9c6a8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe2d1b4, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// you, table, laptop and its price tag
const HOME = grp(0, 0, 1.1); box(1.3, .08, .7, M(0xd8a86a), 0, .5, 0, HOME, .02); [-.55, .55].forEach(x => cyl(.035, .035, .48, M(0x8b90a0), x, .24, 0, HOME));
const LAP = grp(0, .56, 0, HOME); box(.66, .04, .44, M(0x8b90a0), 0, 0, 0, LAP, .01); const lid = grp(0, .02, -.22, LAP); box(.66, .42, .03, M(0x55607e), 0, .21, 0, lid, .01); textPlane("LAPTOP", .46, .12, 0, .22, .02, lid, "#6fb1f5", "#ffffff", 100); lid.rotation.x = -.15;
const YOU = grp(-1.05, 0, 1.25); const youIn = grp(0, 0, 0, YOU); youIn.scale.setScalar(1.25); YOU.rotation.y = .5; const you = person(0x4f8ef0, youIn, 0x6a3f2a);
const PRICE = board(.66, .42, 260, 170, (g, w, h, s) => { const [v, hot] = String(s).split("|"); card(g, w, h, hot ? "#e5484d" : "#fffdf4"); word(g, "PRICE", w / 2, 44, 34, hot ? "#fff" : "#6b5a4a"); word(g, v, w / 2, 112, 68, hot ? "#fff" : "#1d1a1f"); }, .95, 1.15, 1.2, scene, "$");
const stick = (col) => { const g = grp(); box(.4, .14, .04, M(col), 0, 0, 0, g, .01); [-.12, 0, .12].forEach(x => box(.08, .07, .046, M(0x2b2733), x, .01, 0, g, 0, false)); box(.36, .025, .042, M(0xffcf3f), 0, -.07, 0, g, 0, false); return g; };
const MYSTICK = stick(0x38a870);

// factory with chimneys and a belt
const FAC = grp(-.2, 0, -1.3); box(1.8, .9, .8, M(0x8d86b8), 0, .45, 0, FAC, .04); [-.55, 0, .55].forEach(x => { const r = mesh(new THREE.ConeGeometry(.34, .3, 4), M(0x6d6a80), x, 1.05, 0, FAC); r.rotation.y = PI / 4; });
[-.7, -.4].forEach(x => cyl(.08, .1, .8, M(0xd8a86a), x, 1.45, -.2, FAC)); textPlane("MEMORY FACTORY", 1.4, .22, 0, .65, .41, FAC, "#fffdf4", "#1d1a1f", 58);
const SMOKE = [0, 1, 2, 3].map(() => sph(.11, M(0xffffff), 0, 0, 0, scene, false, 10));
const BELT = grp(0, 0, -.55); box(3.6, .1, .34, M(0x55536a), .4, .3, 0, BELT, .02); [-1.1, 0, 1.1, 2.0].forEach(x => cyl(.04, .04, .3, M(0x8b90a0), x, .15, 0, BELT));
const BITS = Array.from({ length: 8 }, () => stick(0x38a870));

// AI data centre on the right
const DC = grp(2.15, 0, -.4); [0, 1, 2].forEach(i => { const g = grp((i - 1) * .48, 0, 0, DC); box(.42, 1.4, .45, M(0x55607e), 0, .7, 0, g, .03); [0, 1, 2, 3, 4].forEach(k => sph(.028, BASIC(k % 2 ? 0x6ff0c0 : 0xffcf3f), -.1, .3 + k * .22, .24, g, false, 8)); }); textPlane("AI DATA CENTRE", 1.1, .19, -.25, 1.6, .2, DC, "#2e3a5c", "#ffffff", 58);
const CART = grp(1.3, 0, -.1); box(.5, .25, .32, M(0xd83b46), 0, .3, 0, CART, .03); [-.17, .17].forEach(x => { const w = cyl(.09, .09, .06, M(0x2b2733), x, .1, .18, CART); w.rotation.x = PI / 2; });
const CARTB = [0, 1, 2].map(i => { const s = stick(0x38a870); CART.add(s); s.position.set(0, .48 + i * .1, 0); return s; });

// the stacked memory, shown large
const HBM = grp(.55, .55, .55); const LAYERS = [0, 1, 2, 3, 4, 5].map(i => { const g = grp(0, i * .1, 0, HBM); box(.55, .07, .4, M(i % 2 ? 0x6fb1f5 : 0x4f8ef0), 0, 0, 0, g, .01); return g; });
const SPACE = board(1.15, .72, 460, 290, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "FACTORY SPACE", w / 2, 48, 38, "#1d1a1f"); word(g, "for the same amount", w / 2, 88, 28, "#6b5a4a"); g.fillStyle = "#38a870"; g.fillRect(40, 125, 130, 44); g.fillStyle = "#4f8ef0"; g.fillRect(40, 200, 340, 44); word(g, "laptop", 235, 148, 30, "#14663a"); word(g, "AI", 415, 222, 32, "#1d4f9c"); }, -.5, 2.15, .2, scene, "");
const CAL = board(.8, .62, 320, 250, (g, w, h, n) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#c8372f"; g.fillRect(14, 14, w - 28, 50); word(g, "NEW FACTORY", w / 2, 40, 30, "#fff"); word(g, "YEAR " + n, w / 2, 150, 66, "#1d1a1f"); }, -1.55, 1.75, -.4, scene, "1");
const GART = board(1.25, .85, 480, 330, (g, w, h, n) => { card(g, w, h, "#2e3a5c"); word(g, "GARTNER FORECAST", w / 2, 55, 36, "#ffcf3f"); word(g, "memory + storage", w / 2, 125, 36, "#c9c6d8"); word(g, "+130%", w / 2, 185, 66, "#ff8f7a"); if (+n > 1) word(g, "PCs  +17%", w / 2, 270, 52, "#fff"); }, 0, 2.2, .3, scene, "1");
const WINDOWS = [-.32, 0, .32].map((x, i) => board(.3, .24, 120, 96, (g, w, h) => { card(g, w, h, ["#6fb1f5", "#ffcf3f", "#b99cf0"][i]); word(g, "\u2715", w / 2, h / 2 + 4, 56, "#1d1a1f"); }, x, 1.35, 1.0, scene, ""));
const SOLDER = grp(.75, .9, 1.35); box(.62, .4, .04, M(0x2f7d55), 0, 0, 0, SOLDER, .01); box(.3, .15, .05, M(0x2b2733), 0, .04, .02, SOLDER, .005); [-.14, -.05, .05, .14].forEach(x => sph(.025, M(0xc9c6d8), x, -.07, .04, SOLDER, false, 8)); textPlane("SOLDERED", .5, .11, 0, -.3, .03, SOLDER, "#e5484d", "#ffffff", 80);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.jumped, E.factories, .3) * .4, bump(t, E.ai, E.chips, .4) * .45, bump(t, E.climb, E.check - .3, .5) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  PRICE.set(t < E.jumped ? "$" : t < E.climb ? "$$|1" : t < E.computers ? "$$$|1" : t < E.check ? "$$$$|1" : t < E.again ? "$$$" : "$$$$|1");
  PRICE.scale.setScalar(1 + [E.jumped, E.less, E.climb, E.computers, E.else].reduce((s, a) => s + bump(t, a, a + .6, .2) * .35, 0));
  you.face(t > E.jumped && t < E.check ? "sad" : "smile");
  you.head.rotation.y = Math.sin(t * 1.4) * .15; you.arms.forEach((a, i) => a.rotation.x = (t > E.buy && t < E.jumped && i) || (t > E.close && t < E.upgrade && i) ? -1.7 : Math.sin(t * 2 + i) * .1);
  lid.rotation.x = -.15 + Math.sin(t * 1.7) * .03; LAP.scale.setScalar(1 + bump(t, E.laptop, E.laptop + .6, .2) * .15);
  const mu = ease(seg(t, E.buy - .1, E.buy + .5));
  MYSTICK.visible = t > E.buy - .1 && t < E.factories; MYSTICK.position.set(lerp(-.9, 0, mu), lerp(1.6, 1.15, mu) + Math.sin(mu * PI) * .3, 1.25); MYSTICK.rotation.z = Math.sin(t * 5) * .15;

  pop(FAC, t, E.factories - .4); FAC.scale.x = FAC.scale.x * (1 + bump(t, E.room, E.room + .8, .2) * .1);
  SMOKE.forEach((s, i) => { const u = (t * .5 + i * .25) % 1; s.visible = t > E.factories; s.position.set(-.75 - u * .5 + (i % 2) * .3, 1.95 + u * 1.0, -1.5); s.scale.setScalar(.5 + u); });
  pop(BELT, t, E.factories - .2);
  const toAI = sm(E.ai, E.ai + 1.5, t);
  BITS.forEach((b, i) => { const u = ((t * .22 + i / 8) % 1); const right = i < 2 + 6 * toAI; b.visible = t > E.factories && u < .95; const x = right ? lerp(-.6, 2.0, u) : lerp(-.6, 0, Math.min(1, u * 2)); const z = right ? -.55 : lerp(-.55, .95, Math.max(0, u * 2 - 1)); b.position.set(x, .45 + (right ? 0 : Math.sin(Math.max(0, u * 2 - 1) * PI) * .4), z); b.scale.setScalar(.8); });
  pop(DC, t, E.ai - .2);
  pop(CART, t, E.huge - .3, E.chips + .5); CART.position.x = lerp(.4, 1.6, ease(seg(t, E.huge, E.chips)));
  pop(HBM, t, E.stacked - .5, E.why - .2); LAYERS.forEach((l, i) => { const at = E.stacked - .4 + i * .16; l.position.y = i * .1 + (1 - eOut(seg(t, at, at + .35))) * 1.2; l.visible = t > at; }); HBM.rotation.y = Math.sin(t * 1.5) * .3;
  pop(SPACE, t, E.twice - .3, E.why - .2);
  pop(CAL, t, E.why - .1, E.climb - .1); CAL.set(String(Math.max(1, Math.min(3, 1 + Math.floor((t - E.years + .8) / .5)))));
  pop(GART, t, E.feb - .1, E.wait - .2); GART.set(t > E.computers - .1 ? "2" : "1");
  WINDOWS.forEach((w, i) => pop(w, t, E.close - .1 + i * .18, E.upgrade - .2));
  pop(SOLDER, t, E.soldered - .2, E.again - .2); SOLDER.rotation.z = Math.sin(t * 3) * .06;
  sparks(t, [[E.jumped, V(.95, 1.15, 1.3)], [E.twice, V(.55, .9, .7)], [E.upgrade, V(0, .8, 1.2)], [E.lasts, V(-.9, 1.3, 1.3)], [E.else, V(2.15, 1.2, 0)]]);
}

const KF = [
  { t: 0, p: push([2.6, 4.4, 10], [1.0, 2.1, 6.4], 0, 2.4), l: V(0, .9, .6), f: 40, g: .01 },
  { t: E.jumped - .3, p: V(1.5, 1.7, 5.0), l: V(.35, 1.0, 1.1), f: 37, g: .9 },
  { t: E.factories - .4, p: V(-1.0, 2.6, 6.6), l: V(-.1, .9, -.9), f: 39, g: 1.2 },
  { t: E.ai - .3, p: V(.6, 2.6, 7.6), l: V(1.0, .9, -.4), f: 40, g: 1.2 },
  { t: E.chips - .3, p: push([1.4, 1.9, 5.0], [1.1, 1.8, 4.4], E.chips, E.twice), l: V(.55, .95, .4), f: 37, g: 1.0 },
  { t: E.twice - .3, p: V(-.4, 2.3, 6.0), l: V(-.1, 1.5, .3), f: 38, g: 1.0 },
  { t: E.every - .3, p: V(.2, 2.8, 7.6), l: V(.5, .9, -.1), f: 40, g: 1.0 },
  { t: E.why - .3, p: V(-2.0, 2.2, 5.6), l: V(-1.1, 1.2, -.7), f: 38, g: 1.1 },
  { t: E.climb - .3, p: V(1.6, 1.8, 5.2), l: V(.4, 1.0, 1.0), f: 37, g: 1.0 },
  { t: E.feb - .3, p: V(0, 2.3, 6.2), l: V(0, 1.75, .2), f: 39, g: 1.0 },
  { t: E.wait - .3, p: orbit([0, 2.8, 7.8], E.wait, 1.3), l: V(.2, .9, 0), f: 40, g: 1.1 },
  { t: E.check - .3, p: V(-1.8, 2.0, 5.2), l: V(-.4, .9, 1.0), f: 37, g: 1.0 },
  { t: E.close - .3, p: V(.3, 1.8, 4.8), l: V(0, 1.0, 1.0), f: 37, g: .9 },
  { t: E.upgrade - .3, p: V(1.7, 2.2, 5.2), l: V(.1, .8, 1.1), f: 37, g: 1.0 },
  { t: E.soldered - .3, p: V(1.6, 1.7, 4.4), l: V(.55, .9, 1.25), f: 36, g: .9 },
  { t: E.again - .3, p: V(-1.0, 2.0, 5.8), l: V(0, .9, .8), f: 38, g: 1.0 },
  { t: E.know - .3, p: push([.4, 2.2, 6.2], [1.0, 3.9, 10.6], E.know, END), l: V(.4, .9, 0), f: 40, g: 1.2 },
];

O(tag("MORE MEMORY?"), .1, E.buy - .15, TOP);
O(mk("JUST BUY MORE", "green"), E.buy, E.jumped - .15, TOP);
O(stamp("PRICE JUMPED"), E.jumped, E.factories - .2, FX(540, 400), { slam: 1, rot: -6 });
O(lab("A FEW FACTORIES", "yel wide"), E.factories - .2, E.room - .15, TOP);
O(lab("LIMITED ROOM", "cyan wide"), E.room, E.ai - .15, TOP);
O(mx("AI BUYS A LOT", "red wide"), E.ai, E.chips - .15, TOP);
O(lab("STACKED MEMORY", "yel wide"), E.chips, E.hbm - .15, TOP);
O(name("THAT'S", "HIGH BANDWIDTH MEMORY"), E.hbm - .1, E.twice - .2, TOP);
O(badge("2\u00d7+", "FACTORY SPACE"), E.twice, E.every - .15, TOP);
O(mx("LESS FOR YOU", "red wide"), E.every, E.why - .15, TOP);
O(lab("BUILD MORE?", "cyan wide"), E.why, E.years - .2, TOP);
O(mx("TAKES YEARS", "red wide"), E.years, E.climb - .15, TOP);
O(lab("PRICES CLIMB", "red big"), E.climb, E.feb - .15, TOP);
O(tag("FEB 2026 FORECAST"), E.feb, E.wait - .15, TOP);
O(lab("WAIT A MONTH?", "yel wide"), E.wait, E.no - .15, TOP);
O(stamp("UNLIKELY"), E.no - .1, E.check - .2, FX(540, 380), { slam: 1, rot: 6 });
O(mk("CHECK WHAT YOU NEED", "green"), E.check, E.close - .15, TOP);
O(mk("CLOSE UNUSED APPS", "green"), E.close, E.upgrade - .2, TOP);
O(mk("UPGRADE OR NEW?", "green"), E.upgrade, E.lasts - .15, TOP);
O(mk("BUY WHAT LASTS", "green wide"), E.lasts, E.soldered - .15, TOP);
O(mx("CAN'T ADD LATER", "red"), E.soldered, E.again - .15, TOP);
O(tag("MORE MEMORY?"), E.again, E.know - .15, TOP);
O(name("KNOW WHO ELSE", "IS BUYING IT"), E.know, END + 1, TOP);
const FLASHES = [[E.jumped, .3], [E.ai, .3], [E.pct, .25], [E.no, .3]];
