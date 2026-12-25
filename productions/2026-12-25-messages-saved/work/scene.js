// ================= MESSAGES: two phones, a wire, a collector, a machine in the future =================
flat(80, 80, 0xbfb6d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc9c1de, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// a padlock and a locked envelope
function padlock(col, parent, x, y, z, s = 1) { const g = grp(x, y, z, parent); box(.22, .18, .08, M(col), 0, 0, 0, g, .02); const sh = mesh(new THREE.TorusGeometry(.075, .022, 8, 16, PI), M(0x8b90a0), 0, .09, 0, g); sph(.025, BASIC(0x1d1a1f), 0, 0, .045, g, false, 8); g.scale.setScalar(s); g.userData.shackle = sh; return g; }
function envelope() { const g = grp(); box(.5, .32, .05, M(0xfffdf4), 0, 0, 0, g, .01); const f = mesh(new THREE.ConeGeometry(.24, .17, 3), M(0xe8d9b8), 0, .07, .035, g); f.rotation.z = PI; f.scale.z = .15; padlock(0xffcf3f, g, 0, -.05, .07, .75); return g; }

// two people and their phones, joined by a wire
const PHONE = (x, col, label) => { const g = grp(x, 0, .9); box(.5, .86, .08, M(0x2b2733), 0, .66, 0, g, .05); box(.42, .72, .02, BASIC(col), 0, .66, .045, g, 0, false); textPlane(label, .42, .13, 0, .9, .07, g, "#fffdf4", "#1d1a1f", 110); return g; };
const ME = PHONE(-.82, 0x6fb1f5, "YOU"), PAL = PHONE(.82, 0x6ff0c0, "FRIEND");
const WIRE = grp(0, 0, .9); box(1.2, .035, .035, M(0x55536a), 0, .5, 0, WIRE, 0);
const MSG = envelope();

// the collector and the shelf of kept copies
const BAD = grp(-.25, 0, -.55); const badIn = grp(0, 0, 0, BAD); badIn.scale.setScalar(1.35); const bad = person(0x3b3848, badIn, 0x1d1a1f); bad.face("sly"); const hood = sph(.19, M(0x2b2733), 0, .06, -.04, bad.head); hood.scale.set(1, .9, .95);
const SHELF = grp(.75, 0, -1.1); [.42, .92, 1.42].forEach(y => box(1.2, .05, .34, M(0xd8a86a), 0, y, 0, SHELF, .01)); [-.6, .6].forEach(x => box(.05, 1.5, .34, M(0xb98a50), x, .75, 0, SHELF, .01));
const KEPT = Array.from({ length: 9 }, (_, i) => { const e = envelope(); e.scale.setScalar(.6); SHELF.add(e); e.position.set(-.36 + (i % 3) * .36, .56 + Math.floor(i / 3) * .5, .05); return e; });

// the future machine
const QC = grp(2.6, 0, -1.3); [[0, 1.9, .55], [1, 1.55, .42], [2, 1.2, .3], [3, .88, .19]].forEach(([i, y, r]) => { cyl(r, r, .06, M(0xffcf3f), 0, y, 0, QC); if (i < 3) [-.5, .5].forEach(a => cyl(.015, .015, .33, M(0xc9c6d8), a * r, y - .17, 0, QC)); }); const CORE = sph(.12, BASIC(0x6ff0c0), 0, .66, 0, QC, false, 12); textPlane("QUANTUM COMPUTER", 1.35, .2, 0, 2.2, .1, QC, "#2e3a5c", "#ffffff", 50);
const YEARS = board(.8, .62, 320, 250, (g, w, h, n) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#c8372f"; g.fillRect(14, 14, w - 28, 50); word(g, "YOUR SECRET", w / 2, 40, 30, "#fff"); word(g, n, w / 2, 135, 84, "#1d1a1f"); word(g, "years old", w / 2, 205, 32, "#6b5a4a"); }, -1.35, 1.9, -.2, scene, "0");

// the fix
const LIST = board(1.25, 1.0, 480, 380, (g, w, h, n) => { card(g, w, h, "#fffdf4"); word(g, "WHERE WE ENCRYPT", w / 2, 52, 36, "#1d1a1f"); ["app traffic", "database", "certificates", "backups"].forEach((s, i) => { if (i < +n) word(g, "\u2713  " + s, w / 2, 130 + i * 64, 40, "#14663a"); }); }, 0, 2.15, .5, scene, "0");
const OLD = padlock(0xffcf3f, scene, -.3, 1.75, 1.0, 2.1), NEW = padlock(0x38a870, scene, .3, 1.75, 1.0, 2.1);
const OLDT = textPlane("OLD", .34, .13, -.34, 2.2, 1.0, scene, "#fffdf4", "#1d1a1f", 120), NEWT = textPlane("NEW", .34, .13, .34, 2.2, 1.0, scene, "#38a870", "#ffffff", 120);
const DATES = board(1.35, .85, 480, 300, (g, w, h, n) => { card(g, w, h, "#2e3a5c"); word(g, "DEADLINES", w / 2, 52, 40, "#ffcf3f"); word(g, "Google aim: 2029", w / 2, 140, 40, "#fff"); if (+n > 1) word(g, "US draft ban: 2035", w / 2, 220, 40, "#ff8f7a"); }, 0, 2.15, .4, scene, "1");

const HELP = grp(.35, 0, -.5); const helpIn = grp(0, 0, 0, HELP); helpIn.scale.setScalar(1.35); const me = person(0x4f8ef0, helpIn, 0x6a3f2a);
const STD = board(1.2, .9, 460, 340, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "NEW STANDARDS", w / 2, 60, 42, "#1d1a1f"); word(g, "quantum resistant", w / 2, 120, 34, "#6b5a4a"); ["FIPS 203", "FIPS 204", "FIPS 205"].forEach((n, i) => word(g, n, w / 2, 185 + i * 56, 40, "#14663a")); }, 0, 1.9, .5, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.copy, E.wait, .4) * .45, bump(t, E.quantum, E.fix - .2, .5) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const u = ((t - E.send) * .45) % 1; const goEnd = t > E.today;
  MSG.position.set(goEnd ? 0 : lerp(-.55, .55, t < E.send ? 0 : u), .75 + Math.sin(t * 4) * .02, .95); MSG.visible = t > E.send - .1 && (t < E.standards || t > E.today - .1); MSG.scale.setScalar(1 + bump(t, E.tomorrow, END, .3) * .5);
  pop(BAD, t, E.copy - .3, E.fix - .1); bad.arms.forEach((a, i) => a.rotation.x = t > E.copy && t < E.cant && i ? -1.8 : Math.sin(t * 2 + i) * .1); bad.head.rotation.y = Math.sin(t * 1.2) * .2;
  pop(SHELF, t, E.keep - .3, E.fix - .1);
  KEPT.forEach((e, i) => { const at = E.keep + i * .42; e.visible = t > at; const w = eOut(seg(t, at, at + .35)); e.position.z = .05 + (1 - w) * 1.4; });
  pop(QC, t, E.quantum - .4, E.fix - .1); QC.rotation.y = Math.sin(t * .8) * .25; CORE.scale.setScalar(1 + Math.sin(t * 7) * .25);
  pop(YEARS, t, E.ten - .3, E.fix - .1); YEARS.set(String(Math.max(0, Math.min(10, Math.floor((t - E.ten) * 6)))));
  pop(HELP, t, E.fix - .15, E.today - .2); me.arms[1].rotation.x = -1.6 + Math.sin(t * 3) * .2; me.head.rotation.y = Math.sin(t * 1.3) * .2;
  pop(STD, t, E.standards - .2, E.list - .2);
  pop(LIST, t, E.list - .2, E.hybrid - .15); LIST.set(String(t < E.list + .5 ? 0 : t < E.uses ? 1 : t < E.certs ? 2 : t < E.backups ? 3 : 4));
  [OLD, OLDT].forEach(o => pop(o, t, E.hybrid - .15, E.google - .15)); [NEW, NEWT].forEach(o => pop(o, t, E.together - .5, E.google - .15));
  if (OLD.visible) OLD.rotation.y = t > E.swap ? ease(seg(t, E.swap, E.swap + .7)) * PI * 2 : Math.sin(t * 2) * .2;
  if (NEW.visible) { NEW.rotation.y = Math.sin(t * 2 + 1) * .2; NEW.scale.setScalar(NEW.scale.x * (1 + bump(t, E.safe2, E.safe2 + .8, .2) * .3)); }
  pop(DATES, t, E.google - .15, E.today - .2); DATES.set(t > E.draft ? "2" : "1");
  sparks(t, [[E.cant, V(.75, 1.2, -1)], [E.standards, V(0, 1.6, .9)], [E.safe2, V(.3, 1.8, 1.1)], [E.tomorrow, V(0, .9, 1.2)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.6, 9], [.6, 1.8, 5.6], 0, 2.4), l: V(0, .8, .7), f: 39, g: .01 },
  { t: E.copy - .3, p: V(-1.2, 2.3, 6.0), l: V(0, .9, 0), f: 40, g: 1.0 },
  { t: E.cant - .3, p: V(1.6, 2.0, 5.2), l: V(.4, 1.0, -.6), f: 38, g: 1.0 },
  { t: E.quantum - .5, p: V(.4, 2.6, 7.0), l: V(1.5, 1.3, -1.0), f: 40, g: 1.2 },
  { t: E.ten - .4, p: V(-1.8, 2.4, 6.2), l: V(-.5, 1.3, -.3), f: 39, g: 1.1 },
  { t: E.fix - .3, p: V(0, 2.3, 7.0), l: V(0, 1.3, .4), f: 40, g: 1.0 },
  { t: E.list - .3, p: push([.3, 2.5, 7.0], [-.1, 2.4, 6.4], E.list, E.hybrid), l: V(0, 1.4, .4), f: 38, g: 1.0 },
  { t: E.hybrid - .3, p: V(-.8, 2.2, 6.2), l: V(0, 1.25, .7), f: 37, g: .9 },
  { t: E.often - .3, p: V(.9, 2.3, 6.2), l: V(0, 1.25, .7), f: 37, g: 1.0 },
  { t: E.google - .3, p: V(0, 2.5, 7.0), l: V(0, 1.35, .4), f: 39, g: 1.0 },
  { t: E.today - .3, p: push([.3, 2.0, 5.4], [1.0, 3.9, 10.6], E.today, END), l: V(0, .8, .8), f: 40, g: 1.2 },
];

O(tag("LOCKED MESSAGE"), .1, E.safe - .15, TOP);
O(lab("SAFE, RIGHT?", "cyan wide"), E.safe, E.not - .1, TOP);
O(stamp("NOT QUITE"), E.not, E.copy - .15, FX(540, 380), { slam: 1, rot: -6 });
O(mx("COPIED TODAY", "red wide"), E.copy, E.keep - .15, TOP);
O(lab("KEPT FOR LATER", "red wide"), E.keep, E.cant - .15, TOP);
O(lab("THEY WAIT", "yel wide"), E.cant, E.what - .15, TOP);
O(lab("WAIT FOR WHAT?", "cyan wide"), E.what, E.quantum - .2, TOP);
O(mx("COULD BREAK THE LOCK", "red"), E.math, E.nobody - .15, TOP);
O(lab("WHEN? NOBODY KNOWS", "yel wide"), E.nobody, E.ten - .3, TOP);
O(badge("10", "YEAR SECRET"), E.ten, E.clock - .15, TOP);
O(stamp("CLOCK IS RUNNING"), E.clock, E.fix - .15, FX(540, 370), { slam: 1, rot: 5 });
O(mk("THE FIX EXISTS", "green wide"), E.fix, E.standards - .2, TOP);
O(name("2024", "NEW STANDARDS"), E.standards - .15, E.list - .15, TOP);
O(mk("1. MAKE A LIST", "green"), E.list, E.hybrid - .15, TOP);
O(mk("2. HYBRID KEYS", "green"), E.hybrid, E.safe2 - .2, TOP);
O(lab("ONE HOLDS = SAFE", "green wide"), E.safe2 - .15, E.often - .15, TOP);
O(mk("3. ROTATE AND SWAP", "green"), E.often, E.google - .15, TOP);
O(tag("THE DEADLINES"), E.google, E.today - .15, TOP);
O(name("LOCKED TODAY.", "AND TOMORROW?"), E.tomorrow - .5, END + 1, TOP);
const FLASHES = [[E.copy, .3], [E.math, .3], [E.clock, .3]];
