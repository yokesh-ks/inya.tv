// ================= AGENT COST: a robot, a growing stack of history, a meter, scissors, limits =================
flat(80, 80, 0xd2dbc8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdde5d4, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const BOT = grp(-.6, 0, 0); box(.6, .5, .45, M(0x8d86b8), 0, .62, 0, BOT, .1); cyl(.11, .17, .35, M(0x55607e), 0, .2, 0, BOT); [-.13, .13].forEach(x => sph(.055, BASIC(0x6ff0c0), x, .66, .24, BOT, false, 8));
const STACK = grp(.55, 0, .1); const SL = Array.from({ length: 20 }, (_, i) => box(.65, .065, .45, M(i % 2 ? 0x6fb1f5 : 0x4f8ef0), Math.sin(i * 4) * .02, .05 + i * .07, 0, STACK, .005));
const HUGE = box(.75, .55, .5, M(0xf2a65a), .55, 1.9, .1, scene, .03); const HT = textPlane("huge file", .6, .2, 0, 0, .26, HUGE, "#fffdf4", "#1d1a1f", 100);
const METER = board(.95, .55, 360, 210, (g, w, h, s) => { const [n, col] = s.split("|"); card(g, w, h, "#fffdf4"); word(g, "cost", w / 2, 52, 40, "#1d1a1f"); word(g, "$" + n, w / 2, 140, 80, col); }, -.55, 1.85, .1, scene, "0.01|#14663a");
const CACHE = board(.8, .4, 300, 150, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "\u26A1 cached", w / 2, h / 2 + 4, 52, "#ffcf3f"); }, .55, 2.15, .2, scene, "");
const FRESH = board(.8, .4, 300, 150, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "new chat", w / 2, h / 2 + 4, 56, "#fff"); }, .55, 1.3, .3, scene, "");
const LIM = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "max 30 steps", w / 2, h / 2 + 4, 44, "#1d1a1f"); }, .5, 1.6, .5, scene, "");
const MOON = grp(1.0, 2.5, -.5); sph(.28, BASIC(0xfff3b0), 0, 0, 0, MOON, false, 14);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.tool, E.cache - .2, .4) * .35, bump(t, E.mistake, E.limit - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  BOT.position.y = Math.abs(Math.sin(t * 3)) * (t > E.steps ? .06 : 0);
  let n = Math.floor(1 + 2 * sm(E.steps, E.again, t) + 17 * sm(E.again, E.twenty + 1.2, t));
  if (t > E.trim) n = Math.max(5, Math.round(20 - 15 * sm(E.trim, E.trim + .8, t)));
  if (t > E.fresh) n = 1;
  if (t > E.night) n = 1 + Math.floor(19 * sm(E.night, E.limit, t));
  if (t > E.limit) n = 6;
  SL.forEach((s, i) => s.visible = t > E.steps - .2 && i < n);
  SL.forEach((s, i) => s.material = t > E.cache && i < n - 2 ? M(0x38a870) : M(i % 2 ? 0x6fb1f5 : 0x4f8ef0));
  pop(HUGE, t, E.tool - .15, E.cache - .25);
  let c = .01 + .3 * sm(E.again, E.twenty + 1, t) + .9 * sm(E.tool, E.cache - .2, t) - .7 * sm(E.cache, E.cache + .8, t) - .3 * sm(E.trim, E.trim + .8, t) + 3 * sm(E.night, E.limit, t);
  if (t > E.limit) c = lerp(c, .2, sm(E.limit, E.limit + .7, t));
  METER.set(c.toFixed(2) + "|" + (c > .25 ? "#c92a2a" : "#14663a"));
  pop(CACHE, t, E.cache - .1, E.trim - .2); pop(FRESH, t, E.fresh - .1, E.night - .2);
  pop(MOON, t, E.night - .1, E.limit - .2); pop(LIM, t, E.limit - .1, E.final - .2);
  sparks(t, [[E.again, V(.55, .6, .6)], [E.cache, V(.55, 1.2, .5)], [E.fresh, V(.55, .5, .6)], [E.limit, V(.5, 1.6, .8)], [E.final, V(0, 1.2, .5)]]);
}

const KF = [
  { t: 0, p: push([1.2, 2.6, 6.0], [-.8, 2.0, 4.8], 0, 2.4), l: V(0, .9, 0), f: 39, g: .01 },
  { t: E.steps - .3, p: V(.3, 2.8, 6.8), l: V(0, .8, 0), f: 40, g: 1.0 },
  { t: E.tool - .3, p: V(1.0, 2.8, 6.8), l: V(.2, 1.0, 0), f: 40, g: 1.0 },
  { t: E.cache - .3, p: V(-.6, 2.8, 6.8), l: V(0, .9, 0), f: 40, g: 1.0 },
  { t: E.night - .3, p: V(.6, 2.8, 7.2), l: V(.1, 1.0, 0), f: 41, g: 1.0 },
  { t: E.final - .3, p: push([0, 2.8, 6.8], [1.2, 3.4, 8.8], E.final - .3, END), l: V(0, .9, 0), f: 40, g: 1.2 },
];

O(tag("ONE QUESTION: CHEAP"), .1, E.steps - .25, TOP);
O(lab("AGENTS WORK IN STEPS", "yel wide"), E.steps - .2, E.again - .25, TOP);
O(mx("HISTORY SENT AGAIN", "red wide"), E.again - .2, E.tool - .25, TOP);
O(mx("PAY TO RE-READ IT", "red wide"), E.tool - .2, E.cache - .25, TOP);
O(mk("1. CACHE", "green wide"), E.cache - .2, E.trim - .25, TOP);
O(mk("2. TRIM RESULTS", "green wide"), E.trim - .2, E.fresh - .25, TOP);
O(mk("3. START FRESH", "green wide"), E.fresh - .2, E.night - .25, TOP);
O(lab("RUN ALL NIGHT?", "cyan wide"), E.night - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.limit - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("4. SET LIMITS", "green wide"), E.limit - .1, E.final - .2, TOP);
O(name("YOUR AGENT", "THINKS CHEAPLY"), E.final - .15, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
