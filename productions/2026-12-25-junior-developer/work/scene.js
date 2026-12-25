// ================= JUNIOR: one desk through 2019, 2023, 2026 =================
flat(80, 80, 0xbfd0d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc9d9de, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// desk, screen and the junior
const DESK = grp(0, 0, .3); box(1.6, .08, .7, M(0xd8a86a), 0, .62, 0, DESK, .02); [-.72, .72].forEach(x => cyl(.04, .04, .6, M(0x8b90a0), x, .3, 0, DESK)); box(.72, .46, .05, M(0x2b2733), 0, .95, -.15, DESK, .03); box(.64, .38, .02, BASIC(0x6fb1f5), 0, .95, -.12, DESK, 0, false); box(.1, .12, .06, M(0x55607e), 0, .7, -.16, DESK, 0, false);
const JR = grp(-1.1, 0, .55); const jrIn = grp(0, 0, 0, JR); jrIn.scale.setScalar(1.25); JR.rotation.y = .6; const jr = person(0x4f8ef0, jrIn, 0x6a3f2a);
const SR = grp(1.2, 0, .35); const srIn = grp(0, 0, 0, SR); srIn.scale.setScalar(1.35); SR.rotation.y = -.55; const sr = person(0x8d86b8, srIn, 0xc9c6d8);
const BOT = grp(1.15, 0, -.5); const botIn = grp(0, 0, 0, BOT); botIn.scale.setScalar(1.3); cyl(.12, .15, .42, M(0x8fb4ea), 0, .5, 0, botIn); box(.46, .34, .34, M(0xf2f0f7), 0, .93, 0, botIn, .07); box(.34, .16, .02, M(0x2b2733), 0, .94, .175, botIn, .02); [-.075, .075].forEach(x => sph(.035, BASIC(0x6ff0c0), x, .94, .19, botIn, false, 10)); [-.06, .06].forEach(x => cyl(.04, .04, .3, M(0x45506e), x, .15, 0, botIn));
const BUG = () => { const g = grp(); sph(.09, M(0xd83b46), 0, 0, 0, g); sph(.05, M(0x2b2733), .09, .02, 0, g); [-.05, .02].forEach(x => [-1, 1].forEach(s => box(.015, .015, .1, M(0x2b2733), x, -.03, s * .09, g, 0, false))); return g; };
const BUGS = [0, 1, 2, 3].map(BUG);
const YEAR = board(.9, .5, 340, 190, (g, w, h, n) => { card(g, w, h, "#2e3a5c"); word(g, n, w / 2, h / 2 + 4, 100, "#ffcf3f"); }, -.3, 2.0, -.2, scene, "2019");
const DATA = board(1.35, 1.05, 480, 380, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "developers 22 to 25", w / 2, 50, 36, "#1d1a1f"); g.fillStyle = "#4f8ef0"; g.fillRect(100, 100, 100, 190); g.fillStyle = "#e5484d"; g.fillRect(280, 132, 100, 158); word(g, "2022", 150, 325, 32, "#6b5a4a"); word(g, "2026", 330, 325, 32, "#6b5a4a"); word(g, "\u221217%", 330, 108, 40, "#c92a2a"); if (+s > 0) word(g, "not proof of the cause", w / 2, 360, 28, "#6b5a4a"); }, .15, 2.25, .2, scene, "0");
const CARDS = ["read and explain code", "test what AI writes", "ship something real"].map((s, i) => board(1.5, .34, 520, 120, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "\u2713 " + s, w / 2, h / 2 + 4, 39, "#14663a"); }, 0, 2.55 - i * .42, .5, scene, ""));

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.straight, E.stanford, .5) * .45, bump(t, E.mistake, E.first - .2, .4) * .4);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  YEAR.set(t < E.y2023 ? "2019" : t < E.y2026 ? "2023" : "2026"); YEAR.visible = t < E.stanford - .2; YEAR.scale.setScalar(1 + bump(t, E.y2023, E.y2023 + .6, .2) * .3 + bump(t, E.y2026, E.y2026 + .6, .2) * .3);
  const ai = t >= E.y2023 - .2 && t < E.project;
  pop(BOT, t, E.y2023 - .2, E.teams - .2); BOT.position.x = lerp(1.15, .55, sm(E.straight, E.straight + .8, t) * (1 - sm(E.stanford - .3, E.stanford + .3, t)));
  SR.visible = t < E.y2023 - .2 || t > E.teams - .3; if (t > E.teams - .3) { SR.visible = false; pop(SR, t, E.teams - .3); }
  BUGS.forEach((b, i) => { const u = (t * .3 + i / 4) % 1; const toBot = t > E.y2026 && t < E.teams; const tx = toBot ? BOT.position.x : -.9, tz = toBot ? -.4 : .55; b.visible = t > E.bugs - .5 && t < E.stanford && u < .92; b.position.set(lerp(0, tx, u), .85 + Math.sin(u * PI) * .55, lerp(.2, tz, u)); b.rotation.y = t * 3; });
  if (t > E.teams) { BUGS[0].visible = true; const g = eOut(seg(t, E.teams, E.teams + 1)); BUGS[0].position.set(lerp(1.0, -.75, g), .95 + Math.sin(g * PI) * .5, .55); }
  jr.face(t > E.straight && t < E.first ? "sad" : "smile"); jr.head.rotation.y = Math.sin(t * 1.3) * .2; jr.arms.forEach((a, i) => a.rotation.x = (t < E.y2026 || t > E.read) && i ? -1.5 + Math.sin(t * 8) * .12 : Math.sin(t * 2 + i) * .08);
  sr.arms[0].rotation.x = -1.3 + Math.sin(t * 2) * .2; sr.head.rotation.y = Math.sin(t * 1.1) * .2;
  pop(DATA, t, E.stanford - .1, E.pointless - .2); DATA.set(t > E.proof - .1 ? "1" : "0");
  [E.read, E.test, E.project].forEach((at, i) => pop(CARDS[i], t, at - .15, E.teams - .2));
  sparks(t, [[E.y2023, V(1.15, 1.2, -.3)], [E.project, V(0, 1.4, .8)], [E.teams, V(1.2, 1.3, .5)], [E.let, V(-1.1, 1.3, .6)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.8, 8.6], [-.4, 2.0, 5.6], 0, 2.6), l: V(-.1, 1.1, .2), f: 39, g: .01 },
  { t: E.y2023 - .3, p: V(.8, 2.2, 5.8), l: V(.15, 1.15, .1), f: 39, g: 1.0 },
  { t: E.who - .3, p: V(-1.6, 2.0, 5.2), l: V(-.3, 1.1, .3), f: 38, g: 1.0 },
  { t: E.stanford - .3, p: V(0, 2.4, 6.6), l: V(.05, 1.6, .2), f: 40, g: 1.1 },
  { t: E.hiring - .3, p: push([.6, 2.4, 6.4], [1.0, 2.4, 5.8], E.hiring, E.pointless), l: V(.05, 1.6, .2), f: 40, g: 1.0 },
  { t: E.pointless - .3, p: V(-1.2, 2.0, 5.4), l: V(-.4, 1.1, .3), f: 38, g: 1.0 },
  { t: E.read - .3, p: V(0, 2.4, 6.6), l: V(0, 1.6, .3), f: 39, g: 1.1 },
  { t: E.teams - .3, p: V(.4, 2.4, 6.0), l: V(0, 1.05, .3), f: 39, g: 1.1 },
  { t: E.every - .3, p: push([.4, 2.2, 6.0], [1.0, 3.9, 10.2], E.every, END), l: V(0, 1.0, .3), f: 40, g: 1.2 },
];

O(tag("LEARNING ON SMALL BUGS"), .1, E.y2023 - .15, TOP);
O(lab("AI WRITES THE DRAFT", "cyan wide"), E.y2023, E.y2026 - .15, TOP);
O(mx("BUGS GO TO AI", "red wide"), E.y2026, E.who - .15, TOP);
O(lab("WHO TRAINS THE NEXT SENIOR?", "yel wide"), E.who, E.stanford - .15, TOP);
O(tag("STANFORD PAYROLL DATA"), E.stanford, E.hiring - .15, TOP);
O(lab("LESS HIRING, NOT MORE FIRING", "yel wide"), E.hiring, E.proof - .15, TOP);
O(lab("NOT PROOF OF THE CAUSE", "cyan wide"), E.proof, E.pointless - .15, TOP);
O(lab("CODING IS POINTLESS?", "cyan wide"), E.pointless, E.mistake - .15, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.first - .15, FX(540, 370), { slam: 1, rot: -6 });
O(lab("THE FIRST JOB ASKS MORE", "yel wide"), E.first, E.read - .15, TOP);
O(mk("WHAT TO PRACTISE", "green"), E.read, E.teams - .15, TOP);
O(mk("GIVE REAL PROBLEMS", "green"), E.teams, E.every - .15, TOP);
O(name("SOMEONE STILL HAS TO", "LET THEM"), E.let - .6, END + 1, TOP);
const FLASHES = [[E.y2026, .3], [E.mistake, .35]];
