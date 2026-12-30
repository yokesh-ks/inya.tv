// ================= BILL: an app box, files flying out, log pile, second database, a growing meter =================
flat(80, 80, 0xdbd3c2, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe5dece, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const APP = grp(0, 0, -.5); box(.8, .7, .5, M(0x4f8ef0), 0, .5, 0, APP, .08); textPlane("YOUR APP", .66, .2, 0, .55, .27, APP, "#fffdf4", "#1d1a1f", 90);
const FILES = Array.from({ length: 10 }, () => box(.2, .26, .03, M(0xfffdf4), 0, 0, 0, scene, .005));
const LOGS = grp(-.9, 0, .2); const PAGES = Array.from({ length: 16 }, (_, i) => box(.55, .07, .45, M(i % 2 ? 0xfffdf4 : 0xe8e2d0), Math.sin(i * 3) * .03, .05 + i * .075, 0, LOGS, .005)); const LL = textPlane("LOGS", .5, .18, 0, 1.45, .05, LOGS, "#2e3a5c", "#ffffff", 100);
const db = x => { const g = grp(x, 0, .2); [0, 1, 2].forEach(k => cyl(.3, .3, .2, M(0xf2a65a), 0, .13 + k * .23, 0, g)); return g; };
const DB = db(.82); const DB2 = db(.45); DB2.position.z = .85;
const METER = board(1.1, .6, 420, 230, (g, w, h, s) => { const [n, col] = s.split("|"); card(g, w, h, "#fffdf4"); word(g, "this month", w / 2, 55, 40, "#1d1a1f"); word(g, "$" + n, w / 2, 150, 90, col); }, -.05, 2.05, -.2, scene, "0|#14663a");
const ALERT = board(.75, .36, 280, 134, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "\u26A0 alert", w / 2, h / 2 + 4, 56, "#1d1a1f"); }, -.5, 1.35, .7, scene, "");
const LIMIT = grp(0, 0, .2); box(1.5, .09, .09, M(0xd83b46), 0, 1.6, 0, LIMIT, .01); textPlane("HARD LIMIT", .8, .18, 0, 1.45, .06, LIMIT, "#d83b46", "#ffffff", 90);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.pay, E.shrink - .2, .5) * .35, bump(t, E.mistake, E.hard - .2, .3) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const small = t > E.shrink;
  FILES.forEach((f, i) => { const u = (t * .65 + i / 10) % 1; f.visible = t > E.download && t < E.logs - .2 ? true : small && t < E.delete && i < 4; f.scale.setScalar(small ? .55 : 1); f.position.set(lerp(0, (i % 2 ? 1 : -1) * 1.3, u), .8 + Math.sin(u * PI) * .8, lerp(-.3, 1.2, u)); f.rotation.z = u * 3 + i; });
  const pile = Math.floor(16 * sm(E.logs, E.logs + 2.5, t) * (1 - .8 * sm(E.delete, E.delete + .8, t)));
  LOGS.visible = t > E.logs - .1; PAGES.forEach((p, i) => p.visible = i < Math.max(1, pile)); LL.position.y = .25 + Math.max(1, pile) * .075;
  pop(DB, t, E.database - .2); pop(DB2, t, E.two - .2);
  const n = 0 + 40 * sm(E.download, E.fast, t) + 45 * sm(E.logs, E.logs + 2, t) + 60 * sm(E.two, E.two + .6, t) - 90 * sm(E.shrink, E.delete + .8, t);
  METER.set(Math.round(n) + "|" + (n > 50 ? "#c92a2a" : "#14663a"));
  pop(ALERT, t, E.alert - .1, E.hard - .2); ALERT.rotation.z = t > E.alert ? Math.sin(t * 14) * .08 : 0;
  pop(LIMIT, t, E.hard - .1);
  sparks(t, [[E.pay, V(0, 1.2, .5)], [E.two, V(.45, .9, .9)], [E.shrink, V(0, 1.2, .3)], [E.hard, V(0, 1.6, .4)], [E.check, V(0, 1.2, .5)]]);
}

const ZOOM = 1.12;
const KF = [
  { t: 0, p: push([1.4, 2.6, 6.4], [-.8, 2.0, 5.0], 0, 2.4), l: V(0, .8, 0), f: 39, g: .01 },
  { t: E.download - .4, p: V(0, 3.0, 7.4), l: V(0, .8, .2), f: 41, g: 1.0 },
  { t: E.logs - .3, p: V(-1.4, 2.8, 6.8), l: V(-.2, .9, 0), f: 40, g: 1.0 },
  { t: E.database - .3, p: V(1.4, 2.8, 6.8), l: V(.2, .9, .1), f: 40, g: 1.0 },
  { t: E.shrink - .3, p: V(0, 3.0, 7.4), l: V(0, .9, .1), f: 41, g: 1.0 },
  { t: E.check - .9, p: push([0, 3.0, 7.4], [1.2, 3.8, 9.0], E.check - .9, END), l: V(0, .9, .1), f: 40, g: 1.2 },
];

O(tag("FREE TIER: $0"), .1, E.download - .15, TOP);
O(mx("DOWNLOADS COST", "red wide"), E.download, E.logs - .25, TOP);
O(mx("LOGS PILE UP", "red wide"), E.logs - .2, E.database - .25, TOP);
O(mx("TWO DATABASES", "red wide"), E.database - .2, E.shrink - .25, TOP);
O(mk("SHRINK AND CACHE", "green wide"), E.shrink - .2, E.delete - .2, TOP);
O(mk("DELETE OLD LOGS", "green wide"), E.delete - .15, E.alert - .25, TOP);
O(lab("SET AN ALERT?", "cyan wide"), E.alert - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.hard - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("ADD A HARD LIMIT", "green wide"), E.hard - .1, E.check - 1.0, TOP);
O(name("CHECK IT BEFORE", "THE BILL DOES"), E.check - .9, END + 1, TOP);
const FLASHES = [[E.pay, .3], [E.mistake, .35]];
