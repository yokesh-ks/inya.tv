// ================= SIGNING KEY: a build robot, its conveyor, the key and a vault =================
flat(80, 80, 0xc4c9d9, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xced3e2, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// build robot and conveyor
const BOT = grp(-.6, 0, .1); const botIn = grp(0, 0, 0, BOT); botIn.scale.setScalar(1.35); box(.42, .46, .3, M(0xf2a65a), 0, .52, 0, botIn, .06); box(.4, .3, .3, M(0xf2f0f7), 0, .95, 0, botIn, .07); box(.3, .13, .02, M(0x2b2733), 0, .96, .155, botIn, .02);
const BEYES = [-.065, .065].map(x => sph(.03, BASIC(0x6ff0c0), x, .96, .17, botIn, false, 10)); [-.1, .1].forEach(x => cyl(.045, .05, .3, M(0x45506e), x, .15, 0, botIn));
const ARMS = [-1, 1].map(s => { const sh = grp(s * .25, .68, 0, botIn); cyl(.035, .035, .3, M(0xf2a65a), 0, -.14, 0, sh); sph(.05, M(0x8b90a0), 0, -.3, 0, sh); sh.rotation.z = s * .12; return sh; });
textPlane("BUILD ROBOT", .9, .17, 0, 1.75, .1, BOT, "#2e3a5c", "#ffffff", 80);
const BELT = grp(.1, 0, .8); box(3, .09, .36, M(0x55536a), 0, .3, 0, BELT, .02); [-1.3, 0, 1.3].forEach(x => cyl(.04, .04, .3, M(0x8b90a0), x, .15, 0, BELT));
const APPS = [0, 1, 2].map(i => { const g = grp(0, .5, 0, BELT); box(.3, .3, .26, M(0x6fb1f5), 0, 0, 0, g, .04); textPlane("APP", .22, .1, 0, .02, .14, g, "#fffdf4", "#1d1a1f", 180); const seal = sph(.07, M(0x38a870), .1, .12, .14, g, false, 10); return { g, seal }; });

// the key
const KEY = grp(); mesh(new THREE.TorusGeometry(.16, .055, 10, 24), M(0xffcf3f), 0, 0, 0, KEY); box(.4, .075, .06, M(0xffcf3f), .33, 0, 0, KEY, .01); box(.075, .15, .06, M(0xffcf3f), .48, -.08, 0, KEY, .01);

// the job file and the thief
const JOB = board(1.1, 1.05, 420, 400, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "release job", w / 2, 48, 40, "#1d1a1f"); ["1. get the code", "2. build the app", "3. sign it"].forEach((t, i) => word(g, t, w / 2, 125 + i * 62, 36, "#6b5a4a")); if (+s > 0) { g.fillStyle = "#ffd9d9"; g.fillRect(22, 292, w - 44, 62); word(g, "4. print the key", w / 2, 324, 38, "#c92a2a"); } }, .95, 1.75, -.2, scene, "0");
const BAD = grp(1.6, 0, -.3); const badIn = grp(0, 0, 0, BAD); badIn.scale.setScalar(1.25); const bad = person(0x3b3848, badIn, 0x1d1a1f); bad.face("sly"); BAD.rotation.y = -.5;
const NEWS = board(1.3, .9, 480, 330, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "DECEMBER 2026", w / 2, 55, 38, "#ffcf3f"); word(g, "Redis accounts", w / 2, 135, 44, "#fff"); word(g, "used to chase", w / 2, 195, 44, "#fff"); word(g, "secrets", w / 2, 255, 48, "#ff8f7a"); }, -.1, 2.4, .2, scene, "");
const SAFE = board(.95, .5, 360, 190, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "\u2713 key replaced", w / 2, 65, 38, "#14663a"); word(g, "software unchanged", w / 2, 128, 32, "#6b5a4a"); }, .1, 2.35, .3, scene, "");

// the vault, the reviewer and the branch gate
const VAULT = grp(.85, 0, -.45); box(.9, 1.0, .5, M(0x55607e), 0, .5, 0, VAULT, .05); const DOOR = grp(0, .5, .26, VAULT); cyl(.24, .24, .05, M(0xc9c6d8), 0, 0, 0, DOOR).rotation.x = PI / 2; box(.32, .045, .05, M(0x2b2733), 0, 0, .04, DOOR, 0, false); textPlane("SIGNING VAULT", .95, .17, 0, 1.2, .1, VAULT, "#38a870", "#ffffff", 70);
const HUMAN = grp(1.35, 0, .3); const humanIn = grp(0, 0, 0, HUMAN); humanIn.scale.setScalar(1.2); const rev = person(0x4f8ef0, humanIn, 0x6a3f2a); HUMAN.rotation.y = -.55;
const OK = board(.7, .4, 270, 150, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "APPROVE", w / 2, 78, 48, "#fff"); }, 1.0, 1.55, .5, scene, "");
const GATE = board(.95, .6, 360, 230, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "main branch", w / 2, 70, 40, "#1d1a1f"); word(g, "\uD83D\uDD12 needs review", w / 2, 150, 36, "#14663a"); }, -.75, 2.1, .2, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.stolen, E.december, .4) * .5, bump(t, E.mistake, E.vault - .3, .4) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const bad2 = (t > E.reads && t < E.december) || (t > E.mistake && t < E.vault);
  BEYES.forEach(e => e.material.color.set(bad2 ? 0xff5a5a : 0x6ff0c0));
  ARMS.forEach((a, i) => a.rotation.x = (t > E.hand && t < E.signature && i) || bad2 ? -1.6 : -1.1 + Math.sin(t * 7 + i * PI) * .25);
  APPS.forEach((a, i) => { const u = (t * .22 + i / 3) % 1; a.g.position.x = lerp(-1.4, 1.4, u); a.seal.visible = u > .5 && !bad2; });

  // the key: handed to the robot, shown off when it leaks, then locked in the vault
  const give = eOut(seg(t, E.hand, E.hand + .8)); const leak = seg(t, E.prints, E.prints + .9); const lock = ease(seg(t, E.vault, E.vault + .9));
  KEY.position.set(lerp(-1.6, -.15, give), lerp(1.8, .95, give), .6); KEY.rotation.z = Math.sin(t * 2) * .12; KEY.scale.setScalar(.8 + bump(t, E.signs, E.signs + .8, .2) * .35);
  if (leak > 0 && t < E.december) { KEY.position.set(lerp(-.15, 1.35, ease(leak)), .95 + Math.sin(leak * PI) * .9, .5); KEY.rotation.z = leak * PI * 2; }
  if (lock > 0) KEY.position.set(lerp(-.15, .7, lock), lerp(.95, .5, lock) + Math.sin(lock * PI) * .8, lerp(.6, -.15, lock));
  KEY.visible = t > E.hand - .05 && !(t > E.vault + .9 && t < E.leaks) ;
  if (t > E.leaks) KEY.position.set(.3, 1.5 + Math.sin(t * 3) * .08, .5);

  pop(JOB, t, E.jobfile - .2, E.december - .2); if (t > E.mistake - .2) { JOB.visible = false; pop(JOB, t, E.mistake - .2, E.vault - .2); } JOB.set(t > E.adds ? "1" : "0");
  pop(BAD, t, E.stolen - .2, E.december - .2);
  pop(NEWS, t, E.december - .15, E.redis2 - .2); pop(SAFE, t, E.redis2 - .1, E.hide - .2);
  pop(VAULT, t, E.vault - .2, E.robot - .1); DOOR.rotation.z = ease(seg(t, E.vault + .9, E.vault + 1.5)) * PI;
  pop(HUMAN, t, E.person - .3, E.robot - .1); pop(OK, t, E.approve - .1, E.protect - .1); rev.arms[0].rotation.x = t > E.approve && t < E.protect ? -1.6 : Math.sin(t * 2) * .1;
  pop(GATE, t, E.protect - .1, E.leaks - .2);
  sparks(t, [[E.signs, V(-.15, .95, .7)], [E.prints, V(1.35, 1.6, .5)], [E.approve, V(1.0, 1.55, .6)], [E.replace, V(.3, 1.5, .6)]]);
}

const KF = [
  { t: 0, p: push([2.4, 4.0, 9], [.4, 2.0, 5.6], 0, 2.4), l: V(-.2, .9, .2), f: 40, g: .01 },
  { t: E.signature - .3, p: V(-1.6, 1.9, 5.0), l: V(-.3, .95, .4), f: 38, g: 1.0 },
  { t: E.jobfile - .5, p: V(.6, 2.2, 6.0), l: V(.3, 1.3, 0), f: 39, g: 1.0 },
  { t: E.stolen - .3, p: V(1.6, 2.3, 6.4), l: V(.5, 1.1, 0), f: 40, g: 1.0 },
  { t: E.reads - .3, p: V(.2, 2.2, 5.8), l: V(.4, 1.2, .2), f: 39, g: .9 },
  { t: E.december - .3, p: V(0, 2.4, 6.8), l: V(0, 1.5, 0), f: 40, g: 1.0 },
  { t: E.hide - .3, p: V(-.4, 2.2, 6.0), l: V(.2, 1.25, .2), f: 39, g: 1.0 },
  { t: E.vault - .3, p: V(1.8, 2.2, 5.6), l: V(.4, .9, -.1), f: 39, g: 1.1 },
  { t: E.person - .3, p: V(-.2, 2.2, 6.0), l: V(.7, 1.0, .1), f: 39, g: 1.0 },
  { t: E.protect - .3, p: V(-1.6, 2.3, 6.6), l: V(-.3, 1.1, .1), f: 40, g: 1.0 },
  { t: E.leaks - .3, p: V(.6, 2.1, 5.6), l: V(.2, 1.1, .2), f: 39, g: 1.0 },
  { t: E.robot - .3, p: push([.4, 2.2, 6.0], [1.0, 3.9, 10.4], E.robot, END), l: V(0, .9, .2), f: 40, g: 1.2 },
];

O(tag("A ROBOT BUILDS IT"), .1, E.hand - .15, TOP);
O(lab("IT GETS THE KEY", "yel wide"), E.hand, E.signature - .15, TOP);
O(mk("\"IT CAME FROM YOU\"", "green"), E.signature, E.jobfile - .2, TOP);
O(lab("IT OBEYS THE JOB FILE", "cyan wide"), E.jobfile - .15, E.stolen - .15, TOP);
O(mx("STOLEN LOGIN", "red wide"), E.stolen, E.adds - .15, TOP);
O(mx("NEW JOB ADDED", "red wide"), E.adds, E.reads - .15, TOP);
O(mx("KEY PRINTED OUT", "red wide"), E.reads, E.december - .15, TOP);
O(tag("\u23E9 DEC 2026"), E.december, E.redis2 - .15, TOP);
O(mk("KEY REPLACED", "green"), E.redis2, E.hide - .15, TOP);
O(lab("HIDE IT AS A SECRET?", "yel wide"), E.hide, E.mistake - .15, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.vault - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("VAULT SIGNS FOR YOU", "green"), E.vault, E.person - .15, TOP);
O(mk("A PERSON APPROVES", "green"), E.person, E.protect - .15, TOP);
O(mk("PROTECT BRANCHES", "green"), E.protect, E.leaks - .2, TOP);
O(mk("LEAKED? NEW KEY", "green"), E.leaks - .15, E.robot - .15, TOP);
O(name("THE ROBOT BUILDS.", "IT NEVER OWNS THE KEY"), E.never - .3, END + 1, TOP);
const FLASHES = [[E.stolen, .3], [E.prints, .3], [E.mistake, .35]];
