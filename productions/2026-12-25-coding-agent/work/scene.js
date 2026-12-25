// ================= AGENT: a brain, tools, a loop ring, a notebook, tests, a fence =================
flat(80, 80, 0xd2cde0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdcd8e8, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const CORE = grp(0, 0, 0); box(.75, .65, .55, M(0x8d86b8), 0, .65, 0, CORE, .14); cyl(.14, .2, .35, M(0x55607e), 0, .18, 0, CORE); [-.16, .16].forEach(x => sph(.065, BASIC(0x6ff0c0), x, .74, .29, CORE, false, 10)); textPlane("MODEL", .6, .16, 0, .5, .29, CORE, "#fffdf4", "#1d1a1f", 100);
const tile = (label, col, x, y, z) => { const g = grp(x, y, z); box(.62, .46, .1, M(col), 0, 0, 0, g, .03); textPlane(label, .56, .2, 0, 0, .06, g, "#fffdf4", "#1d1a1f", 100); return g; };
const TOOLS = [tile("READ", 0x4f8ef0, -.78, 1.55, .1), tile("EDIT", 0xf2a65a, 0, 1.75, .1), tile("RUN", 0xd83b46, .78, 1.55, .1)];
const RING = grp(0, .06, 0); const DOTS = Array.from({ length: 18 }, (_, i) => sph(.06, M(0xffcf3f), Math.cos(i / 18 * PI * 2) * 1.15, 0, Math.sin(i / 18 * PI * 2) * 1.15, RING, false, 8)); const RUNNER = sph(.14, M(0xd83b46), 0, .08, 1.15, RING);
const NOTE = grp(-1.15, 0, .75); box(.55, .72, .08, M(0xfffdf4), 0, .45, 0, NOTE, .02); [.62, .48, .34].forEach(y => box(.36, .03, .02, M(0x6fb1f5), 0, y, .05, NOTE, 0, false)); textPlane("MEMORY", .62, .16, 0, .98, .06, NOTE, "#2e3a5c", "#ffffff", 100);
const TEST = board(.85, .55, 320, 210, (g, w, h, s) => { card(g, w, h, +s === 2 ? "#38a870" : +s === 1 ? "#e5484d" : "#fffdf4"); word(g, "TESTS", w / 2, 65, 56, +s ? "#fff" : "#1d1a1f"); word(g, +s === 2 ? "\u2713 pass" : +s === 1 ? "\u2715 fail" : "\u2026", w / 2, 150, 52, +s ? "#fff" : "#1d1a1f"); }, 1.08, .85, .75, scene, "0");
const DONE = board(.75, .4, 280, 150, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "\u201Cdone!\u201D", w / 2, h / 2 + 4, 60, "#fff"); }, .7, 2.3, .1, scene, "");
const FENCE = grp(); for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; box(.07, .42, .07, M(0xc98a50), Math.cos(a) * 1.9, .21, Math.sin(a) * 1.9, FENCE, .01); }
const ASK = board(.85, .42, 320, 160, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "may I?", w / 2, h / 2 + 4, 70, "#1d1a1f"); }, -.6, 2.35, .3, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.trap, E.check - .3, .4) * .45, bump(t, E.mistake, E.limits - .3, .4) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  CORE.position.y = Math.sin(t * 2) * .025;
  TOOLS.forEach((g, i) => { pop(g, t, [E.readf, E.edit, E.run][i] - .15); g.rotation.z = Math.sin(t * 2.2 + i) * .05; });
  if (t > E.mistake && t < E.limits) TOOLS[2].rotation.z = Math.sin(t * 30) * .2;
  RING.visible = t > E.loop - .2; const a = t * 2.6; RUNNER.position.set(Math.cos(a) * 1.15, .1, Math.sin(a) * 1.15); DOTS.forEach((d, i) => d.visible = t > E.loop - .2 + i * .04);
  pop(NOTE, t, E.memory - .2); pop(TEST, t, E.check - .15);
  TEST.set(t > E.failures + .9 ? "2" : t > E.tests ? "1" : "0");
  pop(DONE, t, E.done - .15, E.check - .2); pop(FENCE, t, E.limits - .2); pop(ASK, t, E.ask - .15, E.parts - .2);
  sparks(t, [[E.tools, V(0, 1.7, .3)], [E.loop, V(0, .3, 1.2)], [E.memory, V(-1.15, 1, .9)], [E.failures + .9, V(1.08, .9, .9)], [E.parts, V(0, 1.2, .5)]]);
}

const KF = [
  { t: 0, p: push([1.8, 2.8, 7.0], [-.7, 1.6, 4.6], 0, 2.6), l: V(0, .8, 0), f: 39, g: .01 },
  { t: E.tools - .3, p: V(.4, 2.4, 6.0), l: V(0, 1.2, 0), f: 39, g: 1.0 },
  { t: E.loop - .3, p: V(0, 4.2, 6.8), l: V(0, .7, .1), f: 41, g: 1.2 },
  { t: E.memory - .3, p: V(-1.8, 3.0, 6.0), l: V(-.4, .9, .2), f: 40, g: 1.0 },
  { t: E.trap - .3, p: V(.8, 2.8, 6.4), l: V(.3, 1.3, .2), f: 40, g: 1.0 },
  { t: E.check - .3, p: V(1.8, 3.0, 6.4), l: V(.4, 1.0, .3), f: 40, g: 1.0 },
  { t: E.mistake - .5, p: V(.6, 2.8, 6.6), l: V(.2, 1.2, 0), f: 40, g: 1.0 },
  { t: E.limits - .3, p: V(0, 4.8, 8.2), l: V(0, .6, 0), f: 41, g: 1.2 },
  { t: E.parts - .3, p: orbit([0, 4.4, 8.4], E.parts, 1.5), l: V(0, .8, 0), f: 41, g: 1.0 },
];

O(tag("IT ONLY WRITES TEXT"), .1, E.model - .15, TOP);
O(lab("1. THE MODEL", "yel wide"), E.model, E.tools - .15, TOP);
O(lab("2. TOOLS", "cyan wide"), E.tools, E.loop - .15, TOP);
O(lab("3. THE LOOP", "yel wide"), E.loop, E.memory - .15, TOP);
O(lab("4. MEMORY", "cyan wide"), E.memory, E.trap - .15, TOP);
O(mx("SAYS DONE, ISN'T", "red wide"), E.trap, E.check - .2, TOP);
O(mk("5. RUN THE TESTS", "green wide"), E.check, E.enough - .2, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.limits - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("6. SET LIMITS", "green wide"), E.limits - .15, E.parts - .2, TOP);
O(name("THAT IS YOUR", "CODING AGENT"), E.agent - .8, END + 1, TOP);
const FLASHES = [[E.trap, .3], [E.mistake, .35]];
