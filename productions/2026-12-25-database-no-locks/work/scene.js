// ================= DATABASE: a doll's-house of rooms behind one front gate =================
flat(80, 80, 0xb9c9a8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc3d2b2, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x8fc3a0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });
const path = mesh(new THREE.CircleGeometry(3.2, 60), M(0xe9e4d8), 0, .012, 0, scene, false); path.rotation.x = -PI / 2;

// building: back wall, floors, dividers
const HOUSE = grp(0, 0, -.5);
box(2.5, 1.9, .12, M(0x8d86b8), 0, .97, -.3, HOUSE, .02);
[.03, .95, 1.9].forEach(y => box(2.6, .08, .75, M(0x6d6a80), 0, y, 0, HOUSE, .01));
[-1.27, 0, 1.27].forEach(x => box(.07, 1.9, .72, M(0x6d6a80), x, .97, 0, HOUSE, .01));
textPlane("DATABASE", .8, .17, 0, 2.02, .2, HOUSE, "#2e3a5c", "#ffffff", 76);
const ROOMS = [[-.63, .45, "ANU", 0x4f8ef0], [.63, .45, "BEN", 0x38a870], [-.63, 1.36, "CAT", 0xe58a3a], [.63, 1.36, "DEV", 0xb06fd8]].map(([x, y, name, col], i) => {
  const g = grp(x, y, 0, HOUSE);
  const rec = grp(0, -.05, .02, g); box(.42, .5, .04, M(0xfffdf4), 0, 0, 0, rec, .01); sph(.075, M(col), 0, .1, .04, rec); [-.06, -.13].forEach(dy => box(.28, .03, .045, M(0x8b90a0), 0, dy, .005, rec, 0, false));
  textPlane(name, .24, .09, 0, .3, .1, rec, "#fffdf4", "#1d1a1f", 130);
  const door = grp(-.56, 0, .36, g); box(1.12, .8, .035, M(0x6fb1f5, { transparent: true, opacity: .5 }), .56, 0, 0, door, .005);
  const lock = grp(0, 0, .42, g); box(.22, .19, .08, M(0xffcf3f), 0, -.03, 0, lock, .03); const sh = mesh(new THREE.TorusGeometry(.07, .024, 8, 20, PI), M(0x8b90a0), 0, .07, 0, lock); sph(.025, BASIC(0x1d1a1f), 0, -.03, .05, lock, false, 8);
  return { g, rec, door, lock, i };
});
// the new, forgotten room
const NEW = grp(1.95, .5, -.5); box(1.05, .9, .1, M(0x8d86b8), 0, 0, -.3, NEW, .02); box(1.1, .08, .7, M(0x6d6a80), 0, -.45, 0, NEW, .01); box(1.1, .08, .7, M(0x6d6a80), 0, .46, 0, NEW, .01); box(.07, .9, .7, M(0x6d6a80), .53, 0, 0, NEW, .01);
textPlane("NEW TABLE", .8, .18, 0, .68, .25, NEW, "#c8372f", "#ffffff", 90); [-.22, .22].forEach(x => { box(.3, .4, .04, M(0xfffdf4), x, -.12, 0, NEW, .01); sph(.05, M(0xe5484d), x, -.02, .04, NEW); });

// front gate and the public key
const GATE = grp(0, 0, .75); [-.5, .5].forEach(x => cyl(.07, .08, 1.0, M(0x55607e), x, .5, 0, GATE));
const gdoors = [-1, 1].map(s => { const g = grp(s * .44, 0, 0, GATE); [0, 1, 2, 3].forEach(k => cyl(.018, .018, .72, M(0x2b2733), -s * (.06 + k * .11), .42, 0, g)); box(.44, .05, .05, M(0x2b2733), -s * .22, .7, 0, g, 0); return g; });
function makeKey(col) { const g = grp(); mesh(new THREE.TorusGeometry(.11, .04, 10, 24), M(col), 0, 0, 0, g); box(.26, .055, .055, M(col), .22, 0, 0, g, .01); box(.045, .1, .055, M(col), .3, -.06, 0, g, .01); return g; }
const KEY = makeKey(0xffcf3f), MASTER = makeKey(0xe5484d);

// phone with the app page
const PHONE = grp(-1.75, .02, .55); PHONE.rotation.y = .35; box(.66, 1.2, .08, M(0x2b2733), 0, .62, 0, PHONE, .08);
const scr = board(.56, 1.04, 280, 520, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "YOUR APP", w / 2, 56, 44, "#1d1a1f"); [0, 1].forEach(i => { g.fillStyle = "#d8e6fb"; g.fillRect(30, 110 + i * 80, w - 60, 56); });
  if (s !== "app") { word(g, "key: pk_9f2\u2026", w / 2, 320, 30, "#c8372f"); } if (s === "del") { g.fillStyle = "#c9c6d8"; g.fillRect(40, 380, w - 80, 74); word(g, "DELETE (hidden)", w / 2, 418, 28, "#6b5a4a"); } }, 0, .62, .05, PHONE, "app");

// you and the stranger, the server
const YOU = grp(-1.0, 0, 1.3); const youIn = grp(0, 0, 0, YOU); youIn.scale.setScalar(1.1); const you = person(0x4f8ef0, youIn, 0x6a3f2a);
const STR = grp(1.45, 0, 1.05); const strIn = grp(0, 0, 0, STR); strIn.scale.setScalar(1.45); STR.rotation.y = -.45; const str = person(0x5a5870, strIn, 0x2b2733); str.face("sly");
const TWO = grp(.1, 0, 1.45); const twoIn = grp(0, 0, 0, TWO); twoIn.scale.setScalar(1.05); const two = person(0xff8f7a, twoIn, 0x2b2733);
const tag2 = textPlane("TEST ACCOUNT", .66, .14, 0, 1.2, .1, TWO, "#fffdf4", "#1d1a1f", 58);
const SRV = grp(2.25, 0, .45); [0, 1, 2].forEach(i => { box(.55, .26, .42, M(0x55607e), 0, .15 + i * .28, 0, SRV, .03); sph(.028, BASIC(0x38e070), -.17, .15 + i * .28, .22, SRV, false, 8); }); textPlane("SERVER", .5, .13, 0, 1.02, .1, SRV, "#fffdf4", "#1d1a1f", 100);

const RULE = board(.95, .6, 380, 240, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "ROW LEVEL", w / 2, 58, 46, "#1d1a1f"); word(g, "SECURITY", w / 2, 108, 46, "#1d1a1f"); word(g, "you see only yours", w / 2, 180, 34, "#1f8a4c"); }, 0, 2.3, .5, scene, "");
const BOTS = board(1.15, .8, 460, 320, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "2026 \u00b7 AI BOT APP", w / 2, 60, 38, "#ffcf3f"); word(g, "locks: OFF", w / 2, 135, 54, "#ff8f7a"); word(g, "1.5M tokens", w / 2, 220, 56, "#fff"); }, -.45, 2.3, .6, scene, "");
const OPS = board(.9, .55, 360, 220, (g, w, h, n) => { card(g, w, h, "#fffdf4"); ["read", "write", "change", "delete"].forEach((l, i) => { const on = i < +n; word(g, (on ? "\uD83D\uDD12 " : "\u25CB ") + l, 95 + (i % 2) * 170, 70 + Math.floor(i / 2) * 80, 36, on ? "#14663a" : "#8b90a0"); }); }, 0, 2.35, .5, scene, "0");
const LOOT = Array.from({ length: 8 }, (_, i) => { const g = grp(); box(.16, .2, .02, M(0xfffdf4), 0, 0, 0, g, .006); sph(.03, M([0x4f8ef0, 0x38a870, 0xe58a3a, 0xb06fd8][i % 4]), 0, .03, .02, g, false, 8); return g; });
const BLOCKED = board(.55, .4, 220, 160, (g, w, h) => { card(g, w, h, "#e5484d"); word(g, "DENIED", w / 2, h / 2 + 4, 50, "#fff"); }, .75, 1.45, 1.2, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.row, E.fix - .2, .4) * .65, bump(t, E.missing, E.button - .2, .4) * .45, bump(t, E.forget - .3, E.test, .4) * .6);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  pop(HOUSE, t, E.database - .5);
  // gate opens on the public key
  const open = ease(seg(t, E.gate - .2, E.gate + .5)); gdoors.forEach((g, i) => g.rotation.y = (i ? 1 : -1) * open * 1.7);
  pop(GATE, t, E.key - .3, E.fix - .2); if (t > E.again - .2) pop(GATE, t, E.again - .1);
  pop(PHONE, t, E.app - .2, E.y2026 - .2); if (t > E.button - .3) pop(PHONE, t, E.button - .2, E.lives - .2);
  scr.set(t < E.page - .2 ? "app" : t > E.button - .2 ? "del" : "key");
  pop(KEY, t, E.key - .1, E.room - .2);
  const ku = ease(seg(t, E.gate - .7, E.gate)); KEY.position.set(lerp(-1.55, -.1, ku), lerp(.95, .5, ku) + Math.sin(ku * PI) * .5, lerp(.75, .95, ku)); KEY.rotation.z = Math.sin(t * 4) * .2;

  // locks appear room by room; doors swing open while unlocked
  ROOMS.forEach(r => {
    const at = E.own - .6 + r.i * .22; pop(r.lock, t, at);
    const swing = ease(seg(t, E.row - .3 + r.i * .15, E.row + .2 + r.i * .15)) * (1 - ease(seg(t, at - .15, at + .25)));
    r.door.rotation.y = -swing * 1.9;
    r.door.scale.setScalar(t > E.room - .3 + r.i * .15 ? 1 : .001); r.door.visible = t > E.room - .3 + r.i * .15;
    r.lock.scale.multiplyScalar(1 + bump(t, E.read + r.i * .1, E.read + .5 + r.i * .1, .15) * .5 + bump(t, E.writing + r.i * .1, E.writing + .5 + r.i * .1, .15) * .5);
    r.g.position.x = (r.i % 2 ? .63 : -.63) + (t > E.locks && t < E.locks + .8 ? Math.sin(t * 30) * .012 : 0);
  });
  LOOT.forEach((l, i) => { const at = E.row + .2 + i * .18, at2 = E.forget + i * .14; const a = seg(t, at, at + 1.1), b = seg(t, at2, at2 + 1.1); const u = a > 0 && a < 1 && t < E.fix ? a : b > 0 && b < 1 ? b : 0; l.visible = u > 0;
    const from = b > 0 && b < 1 ? V(1.95, .5, 0) : V(i % 2 ? .63 : -.63, i % 4 < 2 ? .45 : 1.36, -.1); l.position.set(lerp(from.x, 1.45, u), lerp(from.y, 1.0, u) + Math.sin(u * PI) * .6, lerp(from.z, 1.15, u)); l.rotation.z = u * 5; });

  pop(STR, t, E.stranger - .3, E.y2026 - .3); if (t > E.wrong - .3) pop(STR, t, E.wrong - .2, E.lives + 1.0); if (t > E.forget - .5) pop(STR, t, E.forget - .4, E.test - .1);
  str.arms[0].rotation.x = -1.6 * Math.max(bump(t, E.stranger, E.mistake + .5), bump(t, E.buttons - .2, E.lives), bump(t, E.forget, E.test));
  pop(YOU, t, .1, E.stranger - .2); if (t > E.fix - .3) pop(YOU, t, E.fix - .2, E.button - .2); if (t > E.test - .3) pop(YOU, t, E.test - .2);
  you.face(t > E.forget && t < E.test ? "sad" : "smile");
  you.arms.forEach((a, i) => a.rotation.x = t > E.check - .2 && i ? -1.6 + Math.sin(t * 6) * .2 : Math.sin(t * 2 + i) * .1);

  pop(RULE, t, E.rule - .2, E.own - .55); pop(BOTS, t, E.y2026 - .1, E.button - .2);
  pop(OPS, t, E.read - .2, E.master - .2); OPS.set(t < E.writing ? "1" : String(Math.min(4, 2 + Math.floor((t - E.writing) / .45))));
  pop(SRV, t, E.master - .2, E.until - .2);
  pop(MASTER, t, E.master - .1, E.until - .2); const mu = ease(seg(t, E.server - .3, E.server + .4)); MASTER.position.set(lerp(.3, 2.0, mu), lerp(1.3, .62, mu) + Math.sin(mu * PI) * .7, lerp(1.2, .75, mu));
  pop(NEW, t, E.table - .2);
  const fixNew = ease(seg(t, E.run, E.run + .5)); if (t > E.run) NEW.scale.setScalar(1 + bump(t, E.run, E.run + .7, .2) * .12);
  pop(TWO, t, E.second - .3, E.again - .2); two.arms[1].rotation.x = -1.6 * bump(t, E.first - .2, E.run);
  pop(BLOCKED, t, E.first, E.again - .2); BLOCKED.rotation.z = Math.sin(t * 8) * .05 * bump(t, E.first, E.run);
  sparks(t, [[E.mistake, V(0, 1.0, .2)], [E.own + .3, V(0, 1.0, .1)], [E.server + .2, V(2.2, .7, .5)], [E.run + .1, V(1.95, .6, -.1)], [E.check, V(0, 1.4, .3)]]);
}

const KF = [
  { t: 0, p: push([-2.6, 4.6, 10], [-1.6, 2.2, 6.4], 0, 2.2), l: V(-.6, .95, 0), f: 40, g: .01 },
  { t: E.database - .3, p: V(.8, 2.2, 6.6), l: V(0, 1.15, -.4), f: 39, g: 1.0 },
  { t: E.locks - .2, p: V(.3, 1.6, 4.6), l: V(0, 1.0, -.4), f: 38, g: .9 },
  { t: E.key - .3, p: V(-2.0, 1.8, 4.6), l: V(-1.0, .9, .6), f: 37, g: 1.0 },
  { t: E.page - .2, p: push([-2.3, 1.4, 3.6], [-2.2, 1.3, 3.2], E.page, E.normal), l: V(-1.65, .75, .5), f: 36, g: .8 },
  { t: E.normal - .2, p: V(.4, 2.0, 5.8), l: V(-.2, .7, .6), f: 37, g: 1.0 },
  { t: E.room - .3, p: V(-1.3, 2.0, 6.2), l: V(0, 1.1, -.3), f: 38, g: 1.0 },
  { t: E.stranger - .3, p: V(2.4, 1.9, 5.8), l: V(.6, 1.0, .1), f: 37, g: 1.0 },
  { t: E.mistake - .2, p: V(0, 2.2, 6.6), l: V(0, 1.0, 0), f: 38, g: .5 },
  { t: E.fix - .3, p: V(-.8, 2.4, 6.4), l: V(0, 1.6, -.2), f: 39, g: 1.0 },
  { t: E.own - .8, p: push([.6, 1.7, 5.0], [.2, 1.7, 4.4], E.own - .8, E.y2026), l: V(0, 1.2, -.3), f: 38, g: .9 },
  { t: E.y2026 - .3, p: V(-.9, 2.2, 7.0), l: V(-.2, 1.55, 0), f: 38, g: 1.1 },
  { t: E.button - .3, p: V(-2.4, 1.8, 4.6), l: V(-1.4, .85, .5), f: 37, g: 1.1 },
  { t: E.wrong - .3, p: V(2.2, 1.8, 5.4), l: V(.4, 1.0, .4), f: 37, g: .7 },
  { t: E.lives - .3, p: V(0, 2.0, 5.8), l: V(0, 1.2, -.3), f: 38, g: 1.0 },
  { t: E.read - .3, p: orbit([0, 2.6, 6.8], E.read, 1.0), l: V(0, 1.55, -.2), f: 39, g: .9 },
  { t: E.master - .3, p: V(2.6, 2.0, 5.6), l: V(1.2, .9, .5), f: 37, g: 1.1 },
  { t: E.looks - .3, p: V(0, 2.8, 8.0), l: V(.2, 1.1, 0), f: 40, g: 1.0 },
  { t: E.table - .3, p: V(2.8, 1.8, 5.2), l: V(1.5, .85, -.1), f: 37, g: .9 },
  { t: E.test - .3, p: V(-.6, 2.1, 7.2), l: V(-.1, 1.0, .6), f: 39, g: 1.0 },
  { t: E.first - .3, p: V(1.0, 2.0, 6.0), l: V(.2, 1.1, .7), f: 38, g: .9 },
  { t: E.run - .3, p: V(1.4, 2.6, 7.4), l: V(.7, 1.0, -.1), f: 39, g: 1.0 },
  { t: E.again - .3, p: V(-1.4, 2.0, 6.0), l: V(-.4, 1.0, 0), f: 38, g: 1.0 },
  { t: E.check - .3, p: push([-.6, 2.2, 6.4], [1.4, 3.8, 10.4], E.check, END), l: V(0, 1.1, 0), f: 40, g: 1.2 },
];

O(tag("AI BUILT MY APP"), .1, E.database - .15, TOP);
O(mk("A DATABASE TOO", "green"), E.database, E.locks - .15, TOP);
O(lab("LOCKED DOORS?", "yel wide"), E.locks, E.key - .15, TOP);
O(lab("ONE KEY", "yel wide"), E.key, E.page - .15, TOP);
O(lab("RIGHT IN THE PAGE", "red wide"), E.page, E.normal - .15, TOP);
O(mk("THAT'S NORMAL", "green wide"), E.normal, E.gate - .2, TOP);
O(lab("ONLY THE FRONT GATE", "cyan wide"), E.gate, E.room - .15, TOP);
O(lab("EVERY ROOM, A LOCK", "yel wide"), E.room, E.stranger - .15, TOP);
O(mx("READS EVERY ROW", "red"), E.row - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.fix - .2, FX(540, 400), { slam: 1, rot: -7 });
O(name("THE FIX IS", "ROW LEVEL SECURITY"), E.fix, E.rule + .2, TOP);
O(mk("ONLY YOUR OWN", "green wide"), E.own - .3, E.y2026 - .15, TOP);
O(tag("\u23E9 2026"), E.y2026, E.missing - .15, TOP);
O(mx("LOCKS MISSING", "red wide"), E.missing, E.million - .15, TOP);
O(badge("1M+", "LOGIN TOKENS"), E.million - .2, E.button - .15, TOP);
O(lab("HIDE THE BUTTON?", "cyan wide"), E.button - .1, E.wrong - .2, TOP);
O(stamp("WRONG"), E.wrong - .1, E.lives - .2, FX(540, 380), { slam: 1, rot: 6 });
O(mk("LOCK THE DATA", "green wide"), E.lives, E.read - .15, TOP);
O(mk("READ \u00b7 WRITE \u00b7 DELETE", "green"), E.writing, E.master - .15, TOP);
O(mk("MASTER KEY: SERVER", "green"), E.master, E.looks - .15, TOP);
O(mk("ALL LOCKED", "green wide"), E.looks, E.until - .1, TOP);
O(lab("UNTIL\u2026", "yel big"), E.until, E.table - .15, TOP);
O(mx("NEW TABLE, NO LOCK", "red"), E.table, E.test - .2, TOP);
O(lab("TEST LIKE A STRANGER", "yel wide"), E.test, E.second - .1, TOP);
O(name("THAT'S THE", "STRANGER TEST"), E.second, E.run - .2, TOP);
O(mk("RUN IT EVERY CHANGE", "green"), E.run, E.again - .15, TOP);
O(tag("AI BUILT MY APP"), E.again, E.check - .15, TOP);
O(lab("GO CHECK THE DOORS", "yel wide"), E.check, END + 1, TOP);
const FLASHES = [[E.mistake, .35], [E.million, .3], [E.wrong, .3], [E.forget, .4]];
