// ================= PASSKEY: a phone, a website, two keys, a puzzle, a fake site =================
flat(80, 80, 0xc3d2e0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xcedbe8, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const PHONE = grp(-.68, 0, .4); box(.75, 1.35, .1, M(0x2b2733), 0, .72, 0, PHONE, .06); box(.63, 1.16, .02, BASIC(0x2e3a5c), 0, .73, .062, PHONE, 0, false);
const FACE = grp(0, 1.0, .09, PHONE); sph(.17, BASIC(0xffcf9f), 0, 0, 0, FACE, false, 14).scale.z = .25; [-.06, .06].forEach(x => sph(.025, BASIC(0x1d1a1f), x, .03, .06, FACE, false, 8)); box(.09, .02, .02, BASIC(0x1d1a1f), 0, -.06, .06, FACE, 0, false);
const SITE = board(.95, .72, 360, 275, (g, w, h, s) => { const fake = s === "f"; card(g, w, h, "#fffdf4"); g.fillStyle = fake ? "#c92a2a" : "#2e3a5c"; g.fillRect(12, 12, w - 24, 56); word(g, fake ? "my-b4nk.com" : "mybank.com", w / 2, 41, 36, "#fff"); word(g, fake ? "log in here!" : "welcome", w / 2, 170, 48, "#1d1a1f"); }, .6, 1.15, -.1, scene, "r");
const PASS = board(.9, .34, 340, 128, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "pass123", w / 2, h / 2 + 4, 62, "#c92a2a"); }, -.68, 1.9, .5, scene, "");
const mkKey = col => { const g = grp(); cyl(.13, .13, .07, M(col), 0, 0, 0, g).rotation.x = PI / 2; box(.3, .08, .06, M(col), .22, 0, 0, g, .005); box(.06, .12, .06, M(col), .34, -.08, 0, g, 0); return g; };
const PUB = mkKey(0x38a870), PRIV = mkKey(0xffcf3f);
const PUBT = board(.62, .26, 240, 100, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "public", w / 2, h / 2 + 3, 50, "#fff"); }, .6, 1.75, .2, scene, "");
const PRIVT = board(.62, .26, 240, 100, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "private", w / 2, h / 2 + 3, 50, "#1d1a1f"); }, -.68, 1.75, .6, scene, "");
const PUZ = grp(); box(.3, .3, .3, M(0x8d86b8), 0, 0, 0, PUZ, .05); textPlane("?", .2, .2, 0, 0, .16, PUZ, "#fffdf4", "#1d1a1f", 120);
const BACK = grp(.3, 0, 1.15); box(.34, .62, .07, M(0x2b2733), 0, .34, 0, BACK, .03); box(.27, .5, .02, BASIC(0x38a870), 0, .34, .042, BACK, 0, false); textPlane("BACKUP", .55, .16, 0, .78, .05, BACK, "#38a870", "#ffffff", 90);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.fake, E.passkey - .2, .3) * .5, bump(t, E.wrong, E.only - .3, .4) * .5, bump(t, E.mistake, E.backup - .2, .3) * .4);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  pop(PASS, t, .1, E.passkey - .2); const c = sm(E.fake, E.fake + .7, t); PASS.position.x = lerp(-.68, .45, c);
  SITE.set(((t > E.fake - .2 && t < E.passkey - .2) || (t > E.wrong - .4 && t < E.mistake - .2)) ? "f" : "r");
  const made = t > E.keys - .2; PUB.visible = made; PRIV.visible = made;
  const up = sm(E.public - .1, E.public + .7, t);
  PUB.position.set(lerp(-.55, .48, up), lerp(1.75, 1.95, up) + Math.sin(up * PI) * .4, lerp(.6, .2, up)); PUBT.visible = t > E.public + .6;
  const lock = sm(E.private, E.private + .6, t);
  PRIV.position.set(-.8, lerp(2.0, .5, lock), lerp(.6, .55, lock)); PRIVT.visible = t > E.keys && t < E.only - .3;
  PRIV.scale.setScalar(1 + bump(t, E.answer, E.answer + .7, .2) * .7);
  const go = sm(E.puzzle, E.puzzle + .8, t), ret = sm(E.answer, E.answer + .7, t);
  PUZ.visible = t > E.puzzle - .1 && t < E.face; PUZ.position.set(lerp(lerp(.6, -.55, go), .6, ret), 1.6 + Math.sin((ret > 0 ? ret : go) * PI) * .35, .6); PUZ.rotation.y = t * 3; PUZ.rotation.x = t * 2;
  FACE.visible = t > E.face - .2; FACE.scale.setScalar(1 + bump(t, E.face, E.face + .9, .2) * .35);
  pop(BACK, t, E.backup - .2);
  sparks(t, [[E.keys, V(-.68, 1.8, .7)], [E.public + .7, V(.75, 1.9, .2)], [E.private + .6, V(-.68, .6, .6)], [E.answer + .7, V(.75, 1.4, .2)], [E.backup, V(.3, .7, 1.2)]]);
}

const KF = [
  { t: 0, p: push([1.6, 2.6, 6.8], [-.6, 1.8, 4.8], 0, 2.6), l: V(-.2, 1.2, .2), f: 39, g: .01 },
  { t: E.passkey - .3, p: V(0, 2.8, 6.8), l: V(0, 1.3, .2), f: 40, g: 1.0 },
  { t: E.private - .3, p: V(-1.4, 2.4, 6.0), l: V(-.35, 1.1, .3), f: 39, g: 1.0 },
  { t: E.puzzle - .4, p: V(.2, 2.6, 6.8), l: V(0, 1.2, .2), f: 40, g: 1.0 },
  { t: E.face - .3, p: V(-1.0, 2.0, 5.6), l: V(-.4, 1.1, .3), f: 39, g: 1.0 },
  { t: E.wrong - .9, p: V(1.0, 2.4, 6.4), l: V(.2, 1.2, .1), f: 40, g: 1.0 },
  { t: E.mistake - .9, p: V(.2, 2.8, 6.8), l: V(0, 1.0, .5), f: 40, g: 1.0 },
  { t: E.only - .3, p: push([.2, 2.6, 6.6], [1.0, 3.4, 9.0], E.only - .3, END), l: V(0, 1.1, .3), f: 40, g: 1.2 },
];

O(tag("YOU HAVE A PASSWORD"), .1, E.fake - .15, TOP);
O(mx("A FAKE PAGE COPIES IT", "red wide"), E.fake, E.passkey - .2, TOP);
O(lab("TWO MATCHING KEYS", "yel wide"), E.passkey, E.public - .15, TOP);
O(mk("PUBLIC: GOES OUT", "green wide"), E.public, E.private - .15, TOP);
O(mk("PRIVATE: STAYS", "green wide"), E.private, E.puzzle - .9, TOP);
O(lab("SOLVE THE PUZZLE", "cyan wide"), E.puzzle - .7, E.face - .2, TOP);
O(lab("FACE = UNLOCK", "yel wide"), E.face, E.wrong - .9, TOP);
O(mk("FAKE SITE GETS NOTHING", "green"), E.wrong - .7, E.mistake - .9, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.backup - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("SET UP A BACKUP", "green wide"), E.backup - .1, E.only - .35, TOP);
O(name("THAT IS A", "PASSKEY"), E.only - .3, END + 1, TOP);
const FLASHES = [[E.fake + .7, .35], [E.mistake, .3]];
