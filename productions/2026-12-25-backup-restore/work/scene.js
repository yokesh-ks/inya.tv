// ================= BACKUP: database, nightly copy box, empty file, offsite, restore =================
flat(80, 80, 0xc4d4c6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xcedccf, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const stack = (col, label, x, z) => { const g = grp(x, 0, z); [0, 1, 2].forEach(k => cyl(.38, .38, .24, M(col), 0, .16 + k * .28, 0, g)); textPlane(label, .85, .18, 0, 1.12, .2, g, "#fffdf4", "#1d1a1f", 90); return g; };
const DB = stack(0xf2a65a, "DATABASE", -.55, -.2);
const BK = grp(.55, 0, .2); box(.75, .55, .55, M(0x6fb1f5), 0, .28, 0, BK, .04); box(.79, .1, .59, M(0x4f8ef0), 0, .6, 0, BK, .02); textPlane("BACKUP", .66, .18, 0, .3, .29, BK, "#fffdf4", "#1d1a1f", 90);
const DOT = [0, 1, 2].map(i => box(.16, .2, .03, M(0xfffdf4), 0, 0, 0, scene, .01));
const DONE = board(.9, .45, 340, 170, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "\u2713 done", w / 2, h / 2 + 4, 70, "#fff"); }, .3, 1.5, .3, scene, "");
const EMPTY = board(1.0, .55, 380, 210, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "backup.sql", w / 2, 68, 44, "#1d1a1f"); word(g, "0 KB", w / 2, 150, 72, "#c92a2a"); }, .6, 1.55, .5, scene, "");
const SIZE = board(1.0, .55, 380, 210, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "exists \u2713", w / 2, 68, 46, "#14663a"); word(g, "real size \u2713", w / 2, 145, 46, "#14663a"); }, .55, 1.55, .5, scene, "");
const FAR = grp(.9, 0, -1.4); box(1.0, .7, .6, M(0xfffdf4), 0, .36, 0, FAR, .03); const roof = mesh(new THREE.ConeGeometry(.82, .45, 4), M(0x38a870), 0, .93, 0, FAR); roof.rotation.y = PI / 4; textPlane("ELSEWHERE", .85, .17, 0, 1.35, .1, FAR, "#14663a", "#ffffff", 80);
const VAULT = grp(-.85, 0, .9); box(.65, .7, .5, M(0x55607e), 0, .36, 0, VAULT, .05); cyl(.13, .13, .05, M(0xffcf3f), 0, .4, .27, VAULT).rotation.x = PI / 2; textPlane("LOCKED COPY", .82, .17, 0, .9, .27, VAULT, "#2e3a5c", "#ffffff", 80);
const THIEF = grp(-2.0, 0, -.2); THIEF.rotation.y = .7; const th = person(0x2b2733, THIEF, 0x1d1a1f);
const NEW = grp(-.3, 0, 1.0); box(.75, .8, .55, M(0x55607e), 0, .4, 0, NEW, .05); [0, 1, 2].forEach(k => sph(.04, BASIC(0x6ff0c0), -.2 + k * .15, .65, .29, NEW, false, 8)); textPlane("FRESH MACHINE", .7, .14, 0, .35, .29, NEW, "#fffdf4", "#1d1a1f", 80);
const COUNT = board(1.0, .5, 380, 190, (g, w, h, n) => { card(g, w, h, "#2e3a5c"); word(g, n + " rows", w / 2, h / 2 + 4, 60, "#fff"); }, .2, 1.55, .9, scene, "0");
const CLOCK = board(.75, .45, 280, 170, (g, w, h, n) => { card(g, w, h, "#ffcf3f"); word(g, "\u23F1 " + n + " min", w / 2, h / 2 + 4, 56, "#1d1a1f"); }, -.75, 1.8, .7, scene, "0");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.gone, E.check - .3, .4) * .65, bump(t, E.mistake, E.restore - .3, .4) * .45);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const dead = t > E.gone && t < E.check; DB.rotation.z = dead ? -.5 * sm(E.gone, E.gone + .5, t) : 0; DB.position.y = dead ? -.45 * sm(E.gone, E.gone + .7, t) : 0; DB.scale.setScalar(1);
  DOT.forEach((d, i) => { const u = (t * .7 + i / 3) % 1; d.visible = t < E.gone && u < .9; d.position.set(lerp(-.55, .55, u), .9 + Math.sin(u * PI) * .6, lerp(-.2, .2, u)); });
  pop(DONE, t, E.done - .15, E.gone - .1); pop(EMPTY, t, E.empty - .2, E.check - .1); pop(SIZE, t, E.check, E.else - .2);
  pop(FAR, t, E.else - .15, E.restore - .2); pop(VAULT, t, E.offline - .2, E.restore - .2);
  pop(THIEF, t, E.thief - .2, E.same - .1); th.face("sly"); th.arms[1].rotation.x = -1.4;
  BK.position.x = .55 + (t > E.both && t < E.restore ? Math.sin(t * 50) * .06 : 0); BK.rotation.z = -.35 * bump(t, E.both, E.restore - .3, .3); if (t > E.both && t < E.restore - .3) DB.rotation.z = -.4;
  pop(NEW, t, E.fresh - .2); const load = sm(E.fresh, E.fresh + 1, t); if (t > E.restore) { BK.position.x = .55; BK.position.y = Math.sin(load * PI) * .3; }
  pop(COUNT, t, E.count - .15, E.time - .1); COUNT.set(String(Math.round(1200 * sm(E.count, E.count + .9, t))));
  pop(CLOCK, t, E.time - .15, E.hope - 1.2); CLOCK.set(String(Math.round(12 * sm(E.time, E.time + 1, t))));
  sparks(t, [[E.done, V(.7, 1.45, .4)], [E.gone, V(-.75, .8, 0)], [E.offline, V(-1.3, .9, 1.1)], [E.count + .9, V(.2, 1.55, 1)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.6, 8.4], [-.9, 2.2, 5.4], 0, 2.6), l: V(0, .8, 0), f: 39, g: .01 },
  { t: E.gone - .3, p: V(-1.0, 2.4, 5.8), l: V(-.2, .8, 0), f: 39, g: 1.0 },
  { t: E.empty - .3, p: V(.9, 2.2, 5.2), l: V(.4, 1.0, .2), f: 38, g: 1.0 },
  { t: E.else - .3, p: V(0, 3.6, 7.6), l: V(0, .6, -.2), f: 41, g: 1.2 },
  { t: E.same - .3, p: V(.4, 2.6, 6.2), l: V(0, .8, 0), f: 39, g: 1.0 },
  { t: E.restore - .3, p: V(-.6, 2.6, 6.4), l: V(.2, .9, .4), f: 39, g: 1.0 },
  { t: E.time - .3, p: V(1.0, 2.6, 6.2), l: V(-.2, 1.0, .5), f: 39, g: 1.0 },
  { t: E.hope - 1.6, p: push([.6, 2.6, 6.6], [1.0, 3.6, 9.4], E.hope - 1.6, END), l: V(0, .9, .2), f: 40, g: 1.2 },
];

O(tag("COPIED EVERY NIGHT"), .1, E.done - .2, TOP);
O(mk("DONE", "green wide"), E.done, E.gone - .15, TOP);
O(mx("DATABASE GONE", "red wide"), E.gone, E.empty - .2, TOP);
O(stamp("EMPTY FILE"), E.empty, E.quietly - .3, FX(540, 370), { slam: 1, rot: -6 });
O(lab("FAILING QUIETLY", "yel wide"), E.quietly - .2, E.check - .15, TOP);
O(mk("CHECK IT", "green wide"), E.check, E.else - .15, TOP);
O(mk("COPY ELSEWHERE", "green"), E.else, E.offline - .2, TOP);
O(mk("LOCK ONE COPY", "green"), E.offline, E.same - .15, TOP);
O(lab("SAME SERVER?", "cyan wide"), E.same, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.restore - .3, FX(540, 370), { slam: 1, rot: 6 });
O(mk("PRACTISE RESTORING", "green"), E.restore - .2, E.time - .15, TOP);
O(mk("TIME IT", "green wide"), E.time, E.hope - 1.7, TOP);
O(name("UNTESTED BACKUP =", "A HOPE"), E.hope - 1.6, END + 1, TOP);
const FLASHES = [[E.gone, .4], [E.empty, .35], [E.mistake, .3]];
