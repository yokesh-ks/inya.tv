// ================= FREE SOFTWARE: a box of code that gets a sign, a fence, a curtain, then forks =================
flat(80, 80, 0xcde0d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd8e8df, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const db = (col, label) => { const g = grp(); [0, 1, 2].forEach(i => cyl(.34, .34, .22, M(col), 0, .15 + i * .26, 0, g)); textPlane(label, .6, .18, 0, .98, .2, g, "#fffdf4", "#1d1a1f", 90); return g; };
const MAIN = db(0x4f8ef0, "database"), FORK = db(0xf2a65a, "fork");
const SIGN = (txt, col, fg) => board(1.0, .42, 380, 160, (g, w, h) => { card(g, w, h, col); word(g, txt, w / 2, h / 2 + 4, 50, fg); }, 0, 1.55, .2, scene, "");
const FREE = SIGN("free to use", "#38a870", "#fff"), LIC = SIGN("new licence", "#ffcf3f", "#1d1a1f"), PRIV = SIGN("private now", "#2e3a5c", "#fff");
const CLOUDCO = grp(.75, 1.15, -.4); [[0, 0, .3], [.3, -.05, .21], [-.29, -.07, .2]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, CLOUDCO)); textPlane("$$$", .34, .15, 0, -.02, .32, CLOUDCO, "#38a870", "#ffffff", 90);
const FENCE = grp(0, 0, .55); [-.5, -.25, 0, .25, .5].forEach(x => box(.07, .5, .07, M(0xa4663c), x, .26, 0, FENCE, .01)); box(1.1, .07, .05, M(0xa4663c), 0, .36, 0, FENCE, .01);
const CURTAIN = box(1.0, 1.05, .06, M(0x6b3b73), 0, .55, .45, scene, .02);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.mistake, E.check - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const forked = sm(E.fork - .1, E.fork + .8, t);
  MAIN.position.set(-.55 * forked, 0, -.1); FORK.position.set(.6 * forked, 0, -.1 + .1 * forked); FORK.visible = t > E.fork - .1;
  FORK.position.x += t > E.leave ? .25 * sm(E.leave, E.leave + 1, t) : 0;
  pop(CLOUDCO, t, E.clouds - .2, E.stricter - .2); CLOUDCO.position.y = 1.15 + Math.sin(t * 2) * .04;
  FREE.visible = t > .2 && t < E.stricter - .2; pop(LIC, t, E.stricter - .1, E.private - .2); pop(PRIV, t, E.private - .1, E.fork - .2);
  FENCE.visible = t > E.cost - .2 && t < E.private - .2;
  CURTAIN.visible = t > E.private && t < E.fork - .1; CURTAIN.scale.x = Math.max(.01, sm(E.private, E.private + .7, t));
  if (t > E.mistake && t < E.check - .2) { FREE.visible = true; FREE.rotation.z = -.3 * sm(E.mistake, E.mistake + .4, t); } else FREE.rotation.z = 0;
  sparks(t, [[E.stricter, V(0, 1.55, .5)], [E.private + .7, V(0, .7, .8)], [E.fork + .8, V(.6, .7, .4)], [E.check, V(0, 1.0, .8)], [E.leave, V(.7, .7, .4)]]);
}

const KF = [
  { t: 0, p: push([1.0, 2.4, 6.0], [-.9, 2.2, 5.0], 0, 2.4), l: V(0, .5, 0), f: 40, g: .01 },
  { t: E.clouds - .3, p: V(.7, 2.6, 6.8), l: V(.1, .6, 0), f: 41, g: 1.0 },
  { t: E.stricter - .3, p: V(-.6, 2.6, 6.6), l: V(0, .5, 0), f: 40, g: 1.0 },
  { t: E.private - .3, p: V(0, 2.6, 6.6), l: V(0, .5, 0), f: 40, g: 1.0 },
  { t: E.fork - .3, p: V(0, 3.0, 7.4), l: V(0, .5, 0), f: 41, g: 1.0 },
  { t: E.mistake - .3, p: V(.8, 2.8, 7.0), l: V(.1, .5, 0), f: 41, g: 1.0 },
  { t: E.leave - .7, p: push([0, 2.8, 7.2], [1.2, 3.6, 9.0], E.leave - .7, END), l: V(0, .5, 0), f: 40, g: 1.2 },
];

O(tag("FREE TO USE"), .1, E.clouds - .25, TOP);
O(mx("OTHERS SELL IT", "red wide"), E.clouds - .2, E.stricter - .25, TOP);
O(mk("STRICTER LICENCE", "green wide"), E.stricter - .2, E.cost - .25, TOP);
O(mx("SOME USES COST", "red wide"), E.cost - .2, E.private - .25, TOP);
O(lab("BUILT IN PRIVATE", "cyan wide"), E.private - .2, E.year - .25, TOP);
O(lab("COCKROACHDB, 2026", "yel wide"), E.year - .2, E.fork - 1.9, TOP);
O(mk("OLD CODE: FORK IT", "green wide"), E.fork - 1.8, E.mistake - 1.7, TOP);
O(lab("FREE FOREVER?", "yel wide"), E.mistake - 1.6, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.check - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("CHECK THE LICENCE", "green wide"), E.check - .1, E.who - .2, TOP);
O(mk("WHO CAN FORK IT?", "green wide"), E.who - .1, E.leave - .8, TOP);
O(name("KEEP A WAY", "TO LEAVE"), E.leave - .7, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
