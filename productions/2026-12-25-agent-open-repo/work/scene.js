// ================= REPO: a folder that opens, a hidden file, a worm, a glass box =================
flat(80, 80, 0xb9b3d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc5c0df, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });
const rug = mesh(new THREE.CircleGeometry(3.2, 60), M(0xf1e6d2), 0, .012, 0, scene, false); rug.rotation.x = -PI / 2;

// the project folder, standing open-able
const FOLD = grp(0, 0, -.2);
box(1.3, 1.0, .1, M(0xe0a83c), 0, .55, -.14, FOLD, .03); box(.5, .16, .1, M(0xe0a83c), -.38, 1.1, -.14, FOLD, .03);
const front = grp(0, .08, .1, FOLD); box(1.3, .82, .07, M(0xffcf3f), 0, .41, 0, front, .03); textPlane("PROJECT", .7, .18, 0, .46, .04, front, "#fffdf4", "#1d1a1f", 90);
const PAGES = [-.34, 0, .34].map((x, i) => { const g = grp(x, .7, -.02, FOLD); box(.3, .42, .02, M(0xfffdf4), 0, 0, 0, g, .006); [-.1, -.02, .06].forEach(y => box(.2, .025, .024, M(0x6fb1f5), 0, y, .002, g, 0, false)); return g; });
const SECRET = grp(0, .7, .03, FOLD); box(.42, .54, .025, M(0xff8f7a), 0, 0, 0, SECRET, .008); textPlane("AGENT", .34, .11, 0, .13, .016, SECRET, "#fffdf4", "#c8372f", 120); textPlane("run: \u2620", .34, .11, 0, -.06, .016, SECRET, "#2e3a5c", "#ffffff", 90);

// the robot agent, and you
const BOT = grp(-1.15, 0, .3); BOT.rotation.y = .4;
box(.5, .55, .36, M(0x8fb8ff), 0, .48, 0, BOT, .08); [-.14, .14].forEach(x => cyl(.07, .08, .22, M(0x55607e), x, .11, 0, BOT));
const bhead = grp(0, 1.0, 0, BOT); box(.56, .42, .4, M(0xf4f6ff), 0, 0, 0, bhead, .12); box(.42, .24, .02, M(0x2b2733), 0, 0, .205, bhead, 0, false);
const beyes = [-.1, .1].map(x => sph(.045, new THREE.MeshBasicMaterial({ color: 0x6ff0c0 }), x, .01, .22, bhead, false, 10)); cyl(.012, .012, .14, M(0x8b90a0), 0, .27, 0, bhead); const bulb = sph(.05, new THREE.MeshBasicMaterial({ color: 0x6ff0c0 }), 0, .36, 0, bhead, false);
const barms = [-1, 1].map(s => { const sh = grp(s * .3, .65, .02, BOT); limb(V(0, 0, 0), V(s * .06, -.3, .12), .05, .045, M(0x8fb8ff), sh); sph(.065, M(0xf4f6ff), s * .06, -.32, .13, sh); return sh; });
const YOU = grp(1.35, 0, .45); const youIn = grp(0, 0, 0, YOU); youIn.scale.setScalar(1.45); YOU.rotation.y = -.4; const you = person(0x4f8ef0, youIn, 0x6a3f2a);

// the worm: a chain of green-red beads
const WORM = grp(); const SEG = Array.from({ length: 8 }, (_, i) => sph(i ? .13 - i * .008 : .17, M(i % 2 ? 0xd83b46 : 0xff6a5a), 0, 0, 0, WORM));
[-.06, .06].forEach(x => { sph(.04, M(0xffffff), x, .06, .14, SEG[0], false); sph(.018, BASIC(0x1d1a1f), x, .06, .175, SEG[0], false); });
// many repos
const REPOS = Array.from({ length: 12 }, (_, i) => { const g = grp(-2.3 + (i % 4) * 1.55, 0, -1.6 - Math.floor(i / 4) * .9); box(.6, .42, .08, M(0xffcf3f), 0, .24, 0, g, .02); box(.24, .08, .08, M(0xffcf3f), -.16, .49, 0, g, .02); const dot = sph(.1, M(0xd83b46), .16, .28, .06, g); g.userData.dot = dot; return g; });
function makeKey(col) { const g = grp(); mesh(new THREE.TorusGeometry(.09, .032, 10, 24), M(col), 0, 0, 0, g); box(.2, .045, .045, M(col), .18, 0, 0, g, .01); box(.035, .08, .045, M(col), .24, -.05, 0, g, .01); return g; }
const LOOT = [0, 1, 2, 3].map(() => makeKey(0xffcf3f));
const STOLEN = makeKey(0xffcf3f); const BIN = grp(.85, 0, 1.1); cyl(.19, .15, .38, M(0x8b90a0), 0, .19, 0, BIN); textPlane("DELETED", .3, .09, 0, .22, .2, BIN, "#fffdf4", "#1d1a1f", 90);

const NEWS = board(1.2, .8, 460, 310, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "DECEMBER 2026", w / 2, 62, 40, "#ffcf3f"); word(g, "a worm in", w / 2, 140, 44, "#fff"); word(g, "400+ projects", w / 2, 228, 58, "#ff8f7a"); }, 0, 2.15, -.3, scene, "");
const READ = grp(-.1, 0, .85); const lens = grp(0, .85, 0, READ); mesh(new THREE.TorusGeometry(.24, .04, 10, 30), M(0x55607e), 0, 0, 0, lens); const hd = cyl(.035, .035, .28, M(0x8d5a3a), .23, -.23, 0, lens); hd.rotation.z = PI / 4;

// sealed glass box around the folder
const GBOX = grp(0, 0, -.1); const glass = box(1.75, 1.55, .95, M(0x8fdcff, { transparent: true, opacity: .25, depthWrite: false }), 0, .8, 0, GBOX, .06, false);
[[-.88, .48], [.88, .48], [-.88, -.48], [.88, -.48]].forEach(([x, z]) => cyl(.025, .025, 1.6, M(0x4f8ef0), x, .8, z, GBOX)); textPlane("SEALED BOX", .8, .18, 0, 1.72, .5, GBOX, "#4f8ef0", "#ffffff", 80);
const ASK = board(.72, .5, 320, 220, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "RUN IT?", w / 2, 60, 52, "#1d1a1f"); g.fillStyle = "#38c172"; g.fillRect(28, 125, 118, 62); g.fillStyle = "#e5484d"; g.fillRect(174, 125, 118, 62); word(g, "YES", 87, 157, 36, "#fff"); word(g, "NO", 233, 157, 36, "#fff"); }, -.45, 1.75, .6, scene, "");
const GUARD = grp(1.0, 0, -.6); box(.7, .85, .1, M(0x38a870), 0, .9, 0, GUARD, .08); textPlane("main", .5, .16, 0, 1.05, .056, GUARD, "#fffdf4", "#1d1a1f", 110); textPlane("\uD83D\uDD12", .3, .3, 0, .75, .056, GUARD, "#38a870", "#fff", 300);
const NEWFILE = grp(); box(.3, .4, .025, M(0xff8f7a), 0, 0, 0, NEWFILE, .008); textPlane("NEW?", .26, .11, 0, 0, .016, NEWFILE, "#fffdf4", "#c8372f", 140);
const ALL = Array.from({ length: 6 }, () => makeKey(0x38c172));

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.hidden, E.dec, .4) * .7, bump(t, E.worm, E.delete, .5) * .55, bump(t, E.wrong, E.read - .2, .3) * .4, bump(t, E.until, E.watch, .3) * .45, bump(t, E.hit, E.change + .6, .2) * .3);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  FOLD.position.y = Math.sin(t * 2) * .01; FOLD.scale.setScalar(1 + bump(t, E.download, E.download + .5, .2) * .12);
  const op = ease(seg(t, E.open - .1, E.open + .5)); front.rotation.x = op * .9 * (1 - ease(seg(t, E.box - .3, E.box + .2)));
  PAGES.forEach((p, i) => p.position.y = .7 + bump(t, E.work + i * .15, E.work + .8 + i * .15, .2) * .35 + Math.sin(t * 3 + i) * .01);
  const up = eOut(seg(t, E.settings - .2, E.settings + .4)) * (1 - ease(seg(t, E.dec - .4, E.dec)));
  SECRET.position.set(0, .7 + up * .8 + bump(t, E.read, E.box, .3) * .8, .03 + up * .2);
  SECRET.rotation.z = Math.sin(t * 5) * .07 * bump(t, E.hidden, E.mistake);
  SECRET.scale.setScalar(1 + bump(t, E.run - .1, E.run + 1, .2) * .25 + bump(t, E.hidden, E.hidden + 1, .2) * .25);

  const bad = bump(t, E.hidden, E.dec, .1) > .5 || bump(t, E.until, E.watch, .1) > .5;
  beyes.concat(bulb).forEach(m => m.material.color.setHex(bad ? 0xff5c5c : 0x6ff0c0));
  BOT.position.x = -1.15 + eOut(seg(t, E.work - .3, E.work + .3)) * .1; BOT.position.y = Math.sin(t * 2.4) * .015;
  bhead.rotation.y = Math.sin(t * .9) * .18; barms[1].rotation.x = -1.5 * bump(t, E.open - .2, E.mistake, .3) + (t > E.ask - .3 && t < E.safe ? -.9 : 0); barms[0].rotation.x = Math.sin(t * 2) * .1;
  you.face(t > E.mistake && t < E.read ? "sad" : "smile");
  you.arms.forEach((a, i) => a.rotation.x = t > E.read - .2 && t < E.safe && i ? -1.8 : t > E.watch && t < E.hit && !i ? -1.7 : Math.sin(t * 2 + i) * .1);
  pop(YOU, t, .1); YOU.position.y = Math.abs(Math.sin(t * 5)) * .03 * bump(t, E.look, END + 2);

  // worm crawls out of the folder, then over to the repos
  const w0 = E.worm - .2, on = t > w0 && t < E.delete - .2; WORM.visible = on;
  SEG.forEach((s, i) => { const u = Math.max(0, t - w0 - i * .12), a = u * 1.5; s.position.set(Math.sin(a) * 1.7, .2 + Math.abs(Math.sin(u * 7)) * .12 + Math.max(0, .9 - u) , .9 + Math.cos(a) * .35 - Math.min(1, u * .3) * .4); });
  SEG[0].rotation.y = Math.cos((t - w0) * 1.5) * 1.2;
  REPOS.forEach((r, i) => { pop(r, t, E.hundreds - .2 + i * .06, E.read - .3); r.userData.dot.visible = t > E.hundreds + .2 + i * .14; });
  pop(NEWS, t, E.dec - .1, E.hunts - .2); NEWS.position.y = 2.15 + Math.sin(t * 2) * .03;
  LOOT.forEach((k, i) => { const at = E.hunts + i * .3, u = seg(t, at, at + 1.2); k.visible = u > 0 && u < 1; const s = SEG[0].position; k.position.set(lerp(1.35, s.x, u), lerp(1.0, s.y + .1, u) + Math.sin(u * PI) * .8, lerp(.6, s.z, u)); k.rotation.z = u * 5; });

  pop(BIN, t, E.delete - .2, E.read - .3); pop(STOLEN, t, E.stolen - .2, E.read - .3); STOLEN.position.set(1.3, 1.75 + Math.sin(t * 4) * .06, .7); STOLEN.scale.multiplyScalar(1.8);
  pop(READ, t, E.read - .2, E.box - .3); lens.position.x = Math.sin(t * 2.5) * .25;
  pop(GBOX, t, E.box - .2, E.until - .2);
  pop(ASK, t, E.ask - .3, E.safe - .2);
  pop(GUARD, t, E.branch - .2); 
  const nu = seg(t, E.away - .5, E.away + .3); NEWFILE.visible = t > E.away - .5 && t < E.hit - .2; NEWFILE.position.set(lerp(2.5, .75, eOut(nu)), 1.45 + Math.sin(t * 6) * .04, .35); NEWFILE.rotation.z = (1 - nu) * 4;
  ALL.forEach((k, i) => { pop(k, t, E.change - .2 + i * .12, E.again - .2); const a = i / 6 * PI * 2 + t; k.position.set(Math.cos(a) * 1.0, 1.7 + Math.sin(a) * .35, .7); });
  sparks(t, [[E.mistake, V(0, 1.2, .3)], [E.wrong + .1, V(.85, .6, 1.1)], [E.box + .1, V(0, 1.0, .3)], [E.change, V(0, 1.7, .5)], [E.before, V(0, 1.0, .3)]]);
}

const KF = [
  { t: 0, p: push([2.4, 4.6, 10], [1.0, 2.2, 6.6], 0, 2.4), l: V(0, 1.0, 0), f: 40, g: .01 },
  { t: E.work - .3, p: V(-1.6, 1.9, 5.4), l: V(-.35, .9, 0), f: 37, g: 1.0 },
  { t: E.settings - .3, p: push([.5, 1.9, 4.4], [.3, 1.8, 3.8], E.settings, E.open), l: V(0, 1.35, 0), f: 36, g: .9 },
  { t: E.open - .3, p: V(-1.2, 2.2, 6.0), l: V(-.2, 1.0, 0), f: 38, g: .9 },
  { t: E.hidden - .2, p: V(.3, 1.8, 4.2), l: V(0, 1.3, 0), f: 36, g: .6 },
  { t: E.mistake - .2, p: V(1.3, 2.1, 6.2), l: V(0, 1.1, 0), f: 38, g: .5 },
  { t: E.dec - .3, p: V(0, 2.2, 6.4), l: V(0, 1.6, -.3), f: 39, g: 1.0 },
  { t: E.hundreds - .3, p: V(-.8, 3.8, 7.6), l: V(0, .8, -.6), f: 40, g: 1.2 },
  { t: E.hunts - .3, p: V(1.8, 2.4, 6.0), l: V(.4, .8, .4), f: 38, g: 1.0 },
  { t: E.plant - .3, p: V(-1.5, 3.0, 7.0), l: V(0, .7, -.3), f: 39, g: 1.2 },
  { t: E.delete - .3, p: V(2.0, 1.8, 5.4), l: V(.95, .9, .8), f: 37, g: 1.0 },
  { t: E.read - .3, p: push([-.6, 1.9, 4.8], [-.4, 1.8, 4.3], E.read, E.box), l: V(0, 1.15, .2), f: 37, g: 1.0 },
  { t: E.box - .3, p: V(1.5, 2.3, 6.2), l: V(0, 1.0, 0), f: 38, g: 1.0 },
  { t: E.auto - .3, p: V(-1.9, 2.1, 5.4), l: V(-.5, 1.3, .2), f: 37, g: 1.0 },
  { t: E.safe - .3, p: orbit([0, 2.8, 7.8], E.safe, 1.3), l: V(0, 1.0, 0), f: 40, g: 1.0 },
  { t: E.until - .2, p: V(1.8, 2.0, 5.2), l: V(.6, 1.2, .1), f: 37, g: .9 },
  { t: E.watch - .3, p: V(.2, 2.0, 6.0), l: V(.5, 1.05, -.3), f: 38, g: 1.0 },
  { t: E.hit - .3, p: V(-.9, 2.3, 6.4), l: V(0, 1.35, .2), f: 38, g: 1.0 },
  { t: E.again - .3, p: V(-1.3, 2.0, 5.8), l: V(0, 1.0, 0), f: 38, g: 1.0 },
  { t: E.look - .3, p: push([.4, 2.1, 6.0], [1.4, 3.8, 10.4], E.look, END), l: V(0, 1.05, 0), f: 40, g: 1.2 },
];

O(tag("DOWNLOAD A PROJECT"), .1, E.work - .15, TOP);
O(mk("AGENT GETS TO WORK", "green"), E.work - .2, E.more - .15, TOP);
O(lab("IT READS MORE", "yel wide"), E.more, E.settings - .15, TOP);
O(lab("AGENT SETTINGS", "red wide"), E.settings, E.run - .15, TOP);
O(lab("\"RUN THIS\"", "yel wide"), E.run, E.open - .15, TOP);
O(mx("HIDDEN COMMAND RUNS", "red"), E.hidden - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.dec - .2, FX(540, 400), { slam: 1, rot: -7 });
O(tag("\u23E9 DEC 2026"), E.dec, E.hundreds - .15, TOP);
O(badge("400+", "PROJECTS"), E.hundreds, E.hunts - .15, TOP);
O(lab("STEALS KEYS", "red wide"), E.hunts, E.plant - .15, TOP);
O(name("THAT'S A", "WORM"), E.plant - .1, E.delete - .2, TOP);
O(lab("JUST DELETE IT?", "cyan wide"), E.delete - .1, E.wrong - .2, TOP);
O(stamp("WRONG"), E.wrong - .1, E.stolen - .2, FX(540, 380), { slam: 1, rot: 6 });
O(mx("KEY STILL WORKS", "red"), E.stolen, E.read - .2, TOP);
O(mk("READ SETTINGS FIRST", "green"), E.read, E.box - .15, TOP);
O(mk("SEALED BOX, NO KEYS", "green"), E.box, E.auto - .15, TOP);
O(mk("MAKE IT ASK", "green wide"), E.auto, E.safe - .2, TOP);
O(mk("LOOKS SAFE", "green wide"), E.safe - .1, E.until - .1, TOP);
O(lab("UNTIL\u2026", "yel big"), E.until, E.away - .3, TOP);
O(mx("A NEW FILE", "red wide"), E.away - .2, E.watch - .15, TOP);
O(mk("WATCH NEW FILES", "green"), E.watch, E.branch - .15, TOP);
O(mk("PROTECT MAIN", "green wide"), E.branch, E.hit - .15, TOP);
O(lab("GOT HIT?", "red wide"), E.hit - .1, E.change - .15, TOP);
O(name("CHANGE", "EVERY KEY"), E.change, E.again - .15, TOP);
O(tag("DOWNLOAD A PROJECT"), E.again, E.look - .15, TOP);
O(name("FIRST LOOK AT", "WHAT IT'S TOLD"), E.look, END + 1, TOP);
const FLASHES = [[E.mistake, .35], [E.worm, .3], [E.wrong, .3], [E.until, .35]];
