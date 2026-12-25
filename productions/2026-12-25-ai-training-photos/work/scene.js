// ================= AI AND PHOTOS: your photo, a hungry model box, a terms sheet, an opt-out switch =================
flat(80, 80, 0xd8d0c8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe2dbd3, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const photo = (x, y, z) => board(.82, .82, 300, 300, (g, w, h) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#8fc7ee"; g.fillRect(24, 24, w - 48, h - 80); g.fillStyle = "#e8b08a"; g.beginPath(); g.arc(w / 2, 115, 48, 0, 7); g.fill(); g.fillStyle = "#f2a65a"; g.fillRect(w / 2 - 60, 165, 120, 55); g.fillStyle = "#1d1a1f"; [-18, 18].forEach(d => { g.beginPath(); g.arc(w / 2 + d, 108, 6, 0, 7); g.fill(); }); word(g, "yours", w / 2, h - 30, 38, "#1d1a1f"); }, x, y, z, scene, "");
const PHOTO = photo(-.65, 1.2, .5);
const BOX = grp(.7, 0, -.4); box(.75, .85, .55, M(0x55607e), 0, .45, 0, BOX, .08); box(.45, .14, .03, M(0x2b2733), 0, .62, .29, BOX, 0, false); textPlane("AI model", .65, .2, 0, 1.1, .1, BOX, "#fffdf4", "#1d1a1f", 90);
const sheet = (lines, col, x, y) => board(.95, .55, 360, 210, (g, w, h) => { card(g, w, h, col); const fg = col === "#fffdf4" || col === "#ffcf3f" ? "#1d1a1f" : "#fff"; word(g, lines[0], w / 2, 70, 41, fg); word(g, lines[1], w / 2, 145, 41, fg); }, x, y, .2, scene, "");
const TERMS = sheet(["app terms", "licence?"], "#fffdf4", -.2, 2.2), EU = sheet(["EU:", "rights reserved"], "#2e3a5c", -.2, 2.2), OPT = sheet(["AI training", "opt out: ON"], "#38a870", -.2, 2.2), ORIG = sheet(["original", "+ date"], "#ffcf3f", -.2, 2.2);
const SHIELD = box(.95, .95, .06, M(0x38a870), -.65, 1.2, .38, scene, .08);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.mistake, E.keep - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const pull = sm(E.public - .8, E.public, t) * (1 - sm(E.own - .2, E.own + .4, t));
  PHOTO.position.set(-.65 + .75 * pull, 1.2 - .25 * pull + Math.sin(t * 2) * .03, .5 - .35 * pull);
  BOX.position.x = .7 + (t > E.mistake && t < E.keep ? Math.sin(t * 30) * .03 : 0);
  SHIELD.visible = t > E.opt + .4 && t < E.mistake;
  pop(TERMS, t, E.terms - .1, E.europe - .3); pop(EU, t, E.europe - .2, E.face - .2); pop(OPT, t, E.opt - .1, E.mistake - .3); pop(ORIG, t, E.keep - .1, E.courts - .2);
  sparks(t, [[E.public, V(.1, 1.0, .5)], [E.own, V(-.65, 1.2, .7)], [E.face, V(-.65, 1.4, .8)], [E.opt + .4, V(-.65, 1.2, .8)], [E.given, V(0, 1.2, .8)]]);
}

const KF = [
  { t: 0, p: push([1.0, 2.4, 6.0], [-.9, 2.2, 5.0], 0, 2.4), l: V(0, 1.0, 0), f: 40, g: .01 },
  { t: E.public - .4, p: V(0, 2.6, 7.0), l: V(0, 1.1, 0), f: 41, g: 1.0 },
  { t: E.terms - .3, p: V(-.8, 2.6, 6.8), l: V(0, 1.3, 0), f: 41, g: 1.0 },
  { t: E.face - .3, p: V(-.9, 2.2, 5.8), l: V(-.3, 1.2, 0), f: 40, g: 1.0 },
  { t: E.opt - .3, p: V(.6, 2.6, 7.0), l: V(0, 1.3, 0), f: 41, g: 1.0 },
  { t: E.mistake - 1.2, p: V(.9, 2.6, 6.8), l: V(.1, 1.0, 0), f: 41, g: 1.0 },
  { t: E.keep - .3, p: V(-.6, 2.6, 7.0), l: V(0, 1.3, 0), f: 41, g: 1.0 },
  { t: E.given - .5, p: push([0, 2.6, 7.0], [1.2, 3.4, 8.6], E.given - .5, END), l: V(0, 1.0, 0), f: 40, g: 1.2 },
];

O(tag("IT'S PUBLIC, RIGHT?"), .1, E.public - .25, TOP);
O(mx("PUBLIC ISN'T FREE", "red wide"), E.public - .2, E.own - .25, TOP);
O(mk("STILL YOURS", "green wide"), E.own - .2, E.terms - .25, TOP);
O(lab("READ THE TERMS", "yel wide"), E.terms - .2, E.europe - .3, TOP);
O(mk("RESERVE YOUR RIGHTS", "green wide"), E.europe - .2, E.face - .25, TOP);
O(mk("YOUR FACE IS DATA", "green wide"), E.face - .2, E.opt - .25, TOP);
O(mk("SWITCH ON OPT OUT", "green wide"), E.opt - .2, E.mistake - 1.3, TOP);
O(lab("PULLS IT BACK OUT?", "cyan wide"), E.mistake - 1.2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.keep - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("KEEP ORIGINALS", "green wide"), E.keep - .1, E.courts - .2, TOP);
O(lab("COURTS STILL DECIDING", "yel wide"), E.courts - .1, E.given - .5, TOP);
O(name("POSTED IS NOT", "GIVEN AWAY"), E.given - .4, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
