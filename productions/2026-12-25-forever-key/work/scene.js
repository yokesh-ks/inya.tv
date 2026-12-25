// ================= FOREVER KEY: a build robot on a belt, doors of the cloud, a key that leaks =================
flat(80, 80, 0xc8d4cc, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd3ded6, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

box(2.2, .18, .6, M(0x55607e), 0, .1, .9, scene, .03);
const BOT = grp(-.55, .19, .9); box(.42, .4, .34, M(0x8d86b8), 0, .42, 0, BOT, .08); cyl(.08, .12, .2, M(0x55607e), 0, .12, 0, BOT); [-.09, .09].forEach(x => sph(.04, BASIC(0x6ff0c0), x, .46, .19, BOT, false, 8));
const DOORS = ["data", "servers", "billing"].map((n, i) => { const g = grp((i - 1) * .75, 0, -.7); box(.56, .95, .1, M(0x6b7594), 0, .48, 0, g, .02); const leaf = box(.46, .84, .06, M(0xa4663c), 0, .45, .08, g, .01); textPlane(n, .52, .17, 0, 1.1, .06, g, "#fffdf4", "#1d1a1f", 90); return { g, leaf }; });
const mkKey = col => { const g = grp(); cyl(.13, .13, .07, M(col), 0, 0, 0, g).rotation.x = PI / 2; box(.3, .08, .06, M(col), .22, 0, 0, g, .005); box(.06, .12, .06, M(col), .34, -.08, 0, g, 0); return g; };
const KEY = mkKey(0xffcf3f), PASS = mkKey(0x38a870);
const THIEF = grp(1.0, 0, .2); cyl(.13, .17, .48, M(0x3b3848), 0, .3, 0, THIEF); sph(.18, M(0x3b3848), 0, .72, 0, THIEF); [-.06, .06].forEach(x => sph(.03, BASIC(0xff4d4f), x, .74, .17, THIEF, false, 8));
const YEAR = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#e5484d"); word(g, "1 year later", w / 2, h / 2 + 4, 52, "#fff"); }, -.1, 1.85, .2, scene, "");
const TIME = board(.95, .42, 360, 160, (g, w, h, s) => { card(g, w, h, s === "x" ? "#8a8f9e" : "#fffdf4"); word(g, s === "x" ? "expired" : "\u23F1 " + s + " min", w / 2, h / 2 + 4, 56, s === "x" ? "#fff" : "#1d1a1f"); }, -.1, 1.85, .2, scene, "10");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.leaks, E.stop - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  BOT.position.x = -.55 + Math.sin(t * 1.3) * .25; BOT.position.y = .19 + Math.abs(Math.sin(t * 6)) * .02;
  const stolen = sm(E.leaks, E.leaks + .8, t);
  KEY.visible = t > E.paste && t < E.short - .2 && !(t > E.stop + .5); KEY.position.set(lerp(BOT.position.x, .85, stolen), lerp(1.05, .95, stolen) + Math.sin(stolen * PI) * .5, lerp(.9, .3, stolen));
  PASS.visible = t > E.short; PASS.position.set(BOT.position.x, 1.05 + Math.sin(t * 3) * .04, .9);
  if (t > E.useless - .8) { const s = sm(E.useless - .8, E.useless - .2, t); PASS.position.lerp(V(.85, .95, .3), s); }
  PASS.scale.setScalar(t > E.useless ? Math.max(.001, 1 - sm(E.useless, E.useless + .5, t)) : 1);
  DOORS.forEach((d, i) => {
    let open = 0;
    if (t > E.works && t < E.stop) open = 1;
    else if (t > E.job && i === 1 && t < E.useless) open = 1;
    else if (t > E.short && t < E.job) open = 1;
    d.leaf.scale.x = 1 - .85 * open; d.leaf.position.x = -.19 * open;
  });
  pop(THIEF, t, E.leaks - .2, E.stop - .2); if (t > E.useless - 1.0 && t < E.safe - 1.6) { THIEF.visible = true; THIEF.scale.setScalar(1); }
  pop(YEAR, t, E.later - .3, E.delete - .2); pop(TIME, t, E.minutes - .2, E.safe - 1.7); TIME.set(t > E.useless ? "x" : String(Math.max(1, 10 - Math.floor(Math.max(0, t - E.minutes) * 3))));
  sparks(t, [[E.works, V(0, .8, -.5)], [E.leaks + .8, V(.85, .95, .5)], [E.short, V(-.55, 1.05, 1.0)], [E.useless, V(.85, .95, .5)], [E.safe, V(0, 1.0, .8)]]);
}

const KF = [
  { t: 0, p: push([1.2, 2.8, 6.4], [-1.0, 2.4, 5.4], 0, 2.4), l: V(0, .6, 0), f: 40, g: .01 },
  { t: E.works - .2, p: V(0, 3.0, 7.0), l: V(0, .6, 0), f: 41, g: 1.0 },
  { t: E.leaks - .3, p: V(1.2, 2.8, 6.8), l: V(.2, .7, 0), f: 41, g: 1.0 },
  { t: E.stop - .3, p: V(0, 3.2, 7.2), l: V(0, .6, 0), f: 41, g: 1.0 },
  { t: E.job - .3, p: V(-.9, 2.8, 6.8), l: V(0, .7, 0), f: 41, g: 1.0 },
  { t: E.useless - 1.2, p: V(.9, 2.8, 6.8), l: V(.1, .7, 0), f: 41, g: 1.0 },
  { t: E.safe - 1.7, p: push([0, 3.0, 7.0], [1.2, 3.8, 8.8], E.safe - 1.7, END), l: V(0, .6, 0), f: 40, g: 1.2 },
];

O(tag("ADMIN KEY IN THE PIPELINE"), .1, E.works - .15, TOP);
O(mx("IT CAN DO ANYTHING", "red wide"), E.works, E.leaks - .25, TOP);
O(mx("THE KEY LEAKS", "red wide"), E.leaks - .2, E.delete - .2, TOP);
O(stamp("BIG MISTAKE"), E.delete + .9, E.stop - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("NO FOREVER KEYS", "green wide"), E.stop - .1, E.short - .7, TOP);
O(mk("A SHORT PASS", "green wide"), E.short - .6, E.job - .25, TOP);
O(mk("ONE JOB", "green wide"), E.job - .2, E.place - .25, TOP);
O(mk("ONE PLACE", "green wide"), E.place - .2, E.minutes - .25, TOP);
O(mk("EXPIRES IN MINUTES", "green wide"), E.minutes - .2, E.safe - 1.8, TOP);
O(name("THAT IS A SAFE", "BUILD ROBOT"), E.safe - 1.7, END + 1, TOP);
const FLASHES = [[E.leaks, .4], [E.delete + .9, .3]];
