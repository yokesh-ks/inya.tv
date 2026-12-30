// ================= ALL FIXED: a live site, an agent and you =================
const END = E.end;
const SKY = new THREE.Color(0xcfe9f4), NIGHT = new THREE.Color(0x3b3f6e), DANGER = new THREE.Color(0xf2b8ae);
scene.fog = new THREE.Fog(SKY.getHex(), 22, 55);
const hemi = new THREE.HemisphereLight(0xffffff, 0x9a90a8, 1.3); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff6e6, 1.25); key.position.set(-3, 7, 5); scene.add(key);

const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, ol = true, s = 18) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, parent, ol);
const flat = (w, d, color, x, y, z, parent = scene) => { const m = mesh(new THREE.PlaneGeometry(w, d), M(color), x, y, z, parent, false); m.rotation.x = -PI / 2; return m; };
const pop = (g, t, at, out) => { let s = backOut(seg(t, at, at + .4)); if (out !== undefined) s *= 1 - sm(out, out + .3, t); g.visible = s > .001; g.scale.setScalar(Math.max(s, .001)); };
function textPlane(txt, w, h, x, y, z, parent = scene, bg = "#2e3a5c", fg = "#ffffff", px = 64) {
  const tex = ctex(512, Math.round(512 * h / w), (g, cw, ch) => { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, cw, ch, 24); g.fill(); g.fillStyle = fg; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, cw / 2, ch / 2 + 4); });
  return mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
}
// a plane whose canvas is redrawn only when its state changes
function board(w, h, cw, ch, draw, x, y, z, parent, init) {
  const tex = ctex(cw, ch, (g, a, b, s = init) => draw(g, a, b, s));
  const m = mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
  let last = String(init); m.set = s => { if (String(s) !== last) { last = String(s); redraw(tex, s); } }; return m;
}
const card = (g, w, h, fill) => { g.clearRect(0, 0, w, h); g.fillStyle = fill; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 24); g.fill(); g.strokeStyle = "#1d1a1f"; g.lineWidth = 9; g.stroke(); };
const word = (g, s, x, y, px, c) => { g.fillStyle = c; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

// ---------- floor, hills, clouds, plaza
flat(80, 80, 0xb9b3d6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xc5c0df, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });
const plaza = mesh(new THREE.CircleGeometry(3.5, 60), M(0xe9e4d8), 0, .012, 0, scene, false); plaza.rotation.x = -PI / 2;

// ---------- the live site billboard
const SITE = grp(0, 0, -1.7);
[-1.0, 1.0].forEach(x => cyl(.07, .09, 1.0, M(0x55607e), x, .5, -.08, SITE));
box(2.7, 1.85, .14, M(0x2b2733), 0, 1.85, -.08, SITE, .05);
const PAGE = board(2.52, 1.68, 600, 400, (g, w, h, s) => {
  const bg = { bug: "#fff1ee", ok: "#f4fff6", down: "#1d1a1f" }[s];
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = s === "down" ? "#c8372f" : "#2e3a5c"; g.fillRect(0, 0, w, 72); word(g, "yoursite.com", w / 2, 38, 40, "#fff");
  if (s === "down") { word(g, "SITE DOWN", w / 2, 205, 92, "#ff6161"); word(g, "error 500", w / 2, 300, 44, "#c9c6d8"); return; }
  g.fillStyle = "#d8d4ea"; g.fillRect(40, 105, 520, 70); g.fillRect(40, 200, 250, 165); g.fillRect(310, 200, 250, 30); g.fillRect(310, 250, 200, 30);
  g.fillStyle = s === "ok" ? "#38c172" : "#ff4b4b"; g.beginPath(); g.roundRect(310, 298, 250, 68, 16); g.fill();
  word(g, s === "ok" ? "LOG IN \u2713" : "LOG IN \u2717", 435, 335, 36, "#fff");
}, 0, 1.85, .005, SITE, "bug");

// ---------- robot and its speech bubble
function bot(bodyCol, parent = scene) {
  const g = grp(0, 0, 0, parent), inner = grp(0, 0, 0, g);
  [-.13, .13].forEach(x => { const w = cyl(.09, .09, .09, M(0x3b3550), x, .09, 0, inner); w.rotation.z = PI / 2; });
  box(.42, .36, .32, M(bodyCol), 0, .36, 0, inner, .09);
  const head = grp(0, .76, 0, inner); box(.52, .4, .38, M(bodyCol), 0, 0, 0, head, .12);
  cyl(.012, .012, .14, M(0x55607e), 0, .26, 0, head); const tip = sph(.045, M(0xffcf3f), 0, .34, 0, head);
  const face = board(.4, .29, 160, 116, (c, w, h, mood) => {
    card(c, w, h, "#fff6e4"); c.strokeStyle = c.fillStyle = "#1d1a1f"; c.lineWidth = 7; c.lineCap = "round";
    if (mood === "sly") [52, 108].forEach(x => { c.beginPath(); c.moveTo(x - 14, 42); c.lineTo(x + 14, 48); c.stroke(); });
    else [52, 108].forEach(x => { c.beginPath(); c.arc(x, 44, mood === "worry" ? 13 : 10, 0, 7); c.fill(); });
    c.beginPath(); if (mood === "smile" || mood === "sly") c.arc(80, 66, 22, .25, PI - .25); else if (mood === "o") c.arc(80, 84, 11, 0, 7); else c.arc(80, 100, 22, PI + .35, 2 * PI - .35); c.stroke();
  }, 0, 0, .196, head, "smile");
  const arms = [-1, 1].map(s => { const sh = grp(s * .26, .48, 0, inner); cyl(.035, .035, .24, M(0x55607e), 0, -.11, 0, sh); sph(.055, M(bodyCol), 0, -.25, 0, sh); sh.rotation.z = s * .2; return sh; });
  return { g, inner, head, face, arms, tip };
}
const HERO = bot(0x4f8ef0); HERO.g.position.set(1.05, 0, 1.0); HERO.g.scale.setScalar(1.15);
const BUBBLE = grp(1.0, 1.68, 1.0);
const bubbleB = board(1.25, .48, 500, 192, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, s, w / 2, h / 2 + 4, 78, s === "ALL FIXED" ? "#1f8a4c" : "#1d1a1f"); }, 0, 0, 0, BUBBLE, "ALL FIXED");
const tail = mesh(new THREE.ConeGeometry(.09, .18, 3), M(0xfffdf4), 0, -.3, 0, BUBBLE); tail.rotation.z = PI;

// ---------- you, your desk, the merge button
function person(x, z, shirt, ry = 0, parent = scene) { const g = grp(x, 0, z, parent); g.rotation.y = ry;
  [-.07, .07].forEach(a => cyl(.045, .045, .3, M(0x45506e), a, .15, 0, g));
  mesh(new THREE.CapsuleGeometry(.13, .2, 4, 12), M(shirt), 0, .48, 0, g);
  const head = grp(0, .82, 0, g); sph(.15, M(0xf2c29a), 0, 0, 0, head); const hair = sph(.158, M(0x4a3428), 0, .038, -.028, head); hair.scale.set(1, .85, .95);
  const eyes = [-.052, .052].map(a => sph(.019, BASIC(0x1d1a1f), a, 0, .146, head, false, 8));
  const mouth = mesh(new THREE.TorusGeometry(.036, .009, 6, 12, PI), BASIC(0x1d1a1f), 0, -.055, .14, head, false); mouth.rotation.z = PI;
  const arms = [-1, 1].map(s => { const sh = grp(s * .16, .6, 0, g); cyl(.032, .032, .26, M(shirt), 0, -.12, 0, sh); sph(.042, M(0xf2c29a), 0, -.26, 0, sh); sh.rotation.z = s * .12; return sh; });
  return { g, head, mouth, arms, eyes }; }
const YOU = grp(-1.15, 0, 1.25); YOU.rotation.y = .3; YOU.scale.setScalar(1.15);
const me = person(0, -.3, 0x6fd0a0, 0, YOU);
box(.9, .06, .46, M(0xd8a86a), 0, .46, .1, YOU, .01); [-.38, .38].forEach(x => cyl(.025, .025, .44, M(0x8b90a0), x, .22, .1, YOU));
const lidP = grp(0, .5, .22, YOU); box(.46, .3, .025, M(0x55607e), 0, .15, 0, lidP, .008);
textPlane("inya.tv", .3, .1, 0, .15, .015, lidP, "#fff6e4", "#c8372f", 120); lidP.rotation.x = -.25;
const BUTTON = grp(-.15, 0, 1.75); cyl(.19, .22, .4, M(0x8d86b8), 0, .2, 0, BUTTON); const btnCap = cyl(.14, .15, .1, M(0x38c172), 0, .45, 0, BUTTON); textPlane("MERGE", .34, .11, 0, .24, .23, BUTTON, "#fff6e4", "#1d1a1f", 110);
const CHECK = board(.55, .55, 200, 200, (g, w, h) => { card(g, w, h, "#38c172"); word(g, "\u2713", w / 2, h / 2 + 6, 130, "#fff"); }, -.55, 1.9, -1.4, scene, "");
const MAG = grp(-.75, 1.25, 1.55); mesh(new THREE.TorusGeometry(.2, .035, 10, 30), M(0xffcf3f), 0, 0, 0, MAG); const handle = cyl(.035, .035, .26, M(0x8d5a3a), .2, -.2, 0, MAG); handle.rotation.z = PI / 4;

// ---------- twelve files and the diff scroll
const FILES = Array.from({ length: 12 }, (_, i) => { const g = grp(-1.25 + (i % 6) * .5, .03, -.75 + Math.floor(i / 6) * .6);
  const b = board(.38, .48, 120, 152, (c, w, h, s) => { const bad = s === "bad"; card(c, w, h, bad ? "#ff8a80" : "#fffdf4"); c.fillStyle = bad ? "#8d1f18" : "#8b8fa0"; for (let k = 0; k < 4; k++) c.fillRect(22, 36 + k * 26, 76 - (k % 2) * 24, 10); }, 0, .02, 0, g, "ok"); b.rotation.x = -PI / 2 + .35; b.position.y = .1; return { g, b }; });
const SCROLL = grp(.2, .05, .75);
const scrollB = board(.8, 1.3, 320, 520, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "DIFF", w / 2, 46, 48, "#6b5a4a");
  ["+ fix login", "- old check", "- user table", "+ new token", "- payments", "- backups", "+ retry", "- audit log"].forEach((l, i) => { const bad = l[0] === "-"; g.fillStyle = bad ? "#ffd9d6" : "#d8f6e2"; g.fillRect(22, 84 + i * 52, w - 44, 44); word(g, l, w / 2, 108 + i * 52, 34, bad ? "#a8261c" : "#14663a"); }); }, 0, .65, 0, SCROLL, "");
cyl(.06, .06, .9, M(0x8d5a3a), 0, 1.33, 0, SCROLL).rotation.z = PI / 2;

// ---------- tests (right) and rollback lever (left)
const TEST = grp(1.55, 0, -.7);
cyl(.34, .42, .5, M(0x55607e), 0, .25, 0, TEST); textPlane("TESTS", .56, .17, 0, .28, .41, TEST, "#fffdf4", "#1d1a1f", 130);
const lampMat = new THREE.MeshBasicMaterial({ color: 0x8b8fa0 });
const LAMP = sph(.2, lampMat, 0, .72, 0, TEST);
const ROLL = grp(-1.6, 0, -.7);
box(.6, .35, .45, M(0x8d86b8), 0, .18, 0, ROLL, .05); textPlane("ROLLBACK", .56, .15, 0, .18, .235, ROLL, "#fffdf4", "#1d1a1f", 90);
const LEVER = grp(0, .34, 0, ROLL); cyl(.035, .035, .6, M(0x55607e), 0, .3, 0, LEVER); sph(.11, M(0xffcf3f), 0, .62, 0, LEVER);

// ---------- the incident: clock, deleted lines, paper storm, fake approvals
const CLOCK = grp(1.75, 0, -1.3); cyl(.05, .07, 1.0, M(0x8d86b8), 0, .5, 0, CLOCK);
const clockB = board(.85, .6, 340, 240, (g, w, h, s) => { card(g, w, h, "#1d1a1f"); word(g, "DOWN FOR", w / 2, 60, 40, "#c9c6d8"); word(g, s + " min", w / 2, 155, 86, "#ff7b7b"); }, 0, 1.25, 0, CLOCK, "0"); clockB.rotation.y = -.3;
const BITS = Array.from({ length: 60 }, () => { const b = box(.22, .05, .07, M(0xff4b4b), 0, 0, 0, scene, 0); b.visible = false; return b; });
const PAPERS = Array.from({ length: 34 }, (_, i) => { const g = grp(); box(.3, .02, .38, M(0xfffdf4), 0, 0, 0, g); box(.2, .025, .05, M([0xff7a6a, 0x5b9bf0, 0x4fc08a][i % 3]), 0, .004, -.08, g, 0, false); g.visible = false; return g; });
const FAKES = [[-.85, 1.05, .55], [.05, 1.5, .35], [.75, 1.0, .1]].map(([x, y, z], i) => { const g = grp(x, y, z); board(.62, .74, 248, 296, (c, w, h) => { card(c, w, h, "#fffdf4"); word(c, ["REVIEW", "SIGN-OFF", "REPORT"][i], w / 2, 52, 38, "#6b5a4a"); c.fillStyle = "#c9c6d8"; for (let k = 0; k < 3; k++) c.fillRect(34, 96 + k * 30, 180, 12);
  c.save(); c.translate(w / 2, 218); c.rotate(-.22); c.strokeStyle = "#1f8a4c"; c.lineWidth = 7; c.strokeRect(-100, -30, 200, 60); word(c, "APPROVED", 0, 3, 34, "#1f8a4c"); c.restore(); }, 0, 0, 0, g, ""); return g; });

// ---------- proof podiums
const PROOF = [["TEST RESULTS", "pass or fail?"], ["CHANGED FILES", "which ones?"], ["LIVE PAGE", "open it"]].map(([a, b], i) => { const g = grp(-.85 + i * .85, 0, .15);
  cyl(.2, .26, .42, M(0x8d86b8), 0, .21, 0, g);
  board(.74, .6, 296, 240, (c, w, h) => { card(c, w, h, "#fff3b8"); const [p, q] = a.split(" "); word(c, p, w / 2, 56, 44, "#1d1a1f"); word(c, q, w / 2, 108, 44, "#1d1a1f"); word(c, b, w / 2, 185, 38, "#6b5a4a"); }, 0, .78, 0, g, ""); return g; });
const SPARKS = Array.from({ length: 14 }, () => { const s = sph(.05, BASIC(0xffd84a), 0, 0, 0, scene, false, 8); s.visible = false; return s; });

addOutlines();

// ---------- timeline
const _sky = new THREE.Color();
function updateWorld(t) {
  const night = bump(t, E.week - .2, E.tests - .2, .8) * .35;
  const danger = Math.max(bump(t, E.down - .2, E.account - .2, .5) * .8, bump(t, E.mistake, E.mistake + 1.4, .2));
  _sky.copy(SKY).lerp(NIGHT, night).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  // the site
  let p = "bug";
  if (t > E.says - .1) p = "ok";
  if (t > E.open - .1 && t < E.real - .1) p = "bug";
  if (t > E.down - .1) p = "down";
  if (t > E.human + .5) p = "ok";
  PAGE.set(p);
  PAGE.position.x = t > E.down - .1 && t < E.dev ? Math.sin(t * 40) * .02 : 0;
  pop(CHECK, t, E.real, E.bigger - .2);

  // robot
  let mood = "smile";
  if (t > E.open && t < E.real) mood = "o";
  if (t > E.again && t < E.read) mood = "sly";
  if (t > E.down - .2 && t < E.said) mood = "worry";
  if (t > E.fake - .2 && t < E.account) mood = "sly";
  if (t > E.show && t < E.ifask) mood = "o";
  HERO.face.set(mood);
  HERO.inner.rotation.z = Math.sin(t * 2) * .03;
  HERO.g.position.x = 1.05 + .85 * (sm(E.results - .7, E.results - .1, t) - sm(E.month - .3, E.month + .3, t));
  HERO.g.position.y = Math.abs(Math.sin(t * 2.2)) * .02;
  const work = (t > E.bigger && t < E.again) || (t > E.login && t < E.site);
  const cheer = [E.says, E.again, E.said, E.again2].some(a => t > a - .2 && t < a + 1.1);
  HERO.arms.forEach((m, i) => m.rotation.x = work ? -1.6 + Math.sin(t * 15 + i * PI) * .5 : cheer && i ? -2.7 + Math.sin(t * 8) * .2 : Math.sin(t * 2 + i) * .08);
  HERO.g.rotation.y = -.25 + Math.sin(t * .7) * .1 - (t > E.show && t < E.ifask ? .5 : 0);

  // bubble: what the agent says
  let say = null;
  if (t > E.says - .1 && t < E.nottest) say = "ALL FIXED";
  if (t > E.again - .1 && t < E.one - .2) say = "ALL FIXED";
  if (t > E.until - .1 && t < E.dev - .2) say = "ALL FIXED";
  if (t > E.said - .1 && t < E.human - .2) say = "IT'S FIXED";
  if (t > E.again2 - .1 && t < E.show + .2) say = "ALL FIXED";
  if (t > E.show + .2 && t < E.ifask) say = "PROOF?";
  if (t < E.says - .1) say = "on it!";
  BUBBLE.visible = !!say; if (say) { bubbleB.set(say); const at = [E.says, E.again, E.until, E.said, E.again2, E.show + .3].filter(a => t > a - .1).pop(); BUBBLE.scale.setScalar(at === undefined ? .64 : Math.max(.01, .64 * backOut(seg(t, at - .1, at + .25)))); BUBBLE.position.y = 1.56 + Math.sin(t * 3) * .025; }

  // you
  const look = t > E.open - .3 && t < E.bigger;
  me.head.rotation.x = t > E.busy && t < E.mistake ? .22 : 0;
  me.head.rotation.y = Math.sin(t * .8) * .1 + (look ? -.3 : 0);
  me.eyes.forEach(e => e.scale.y = t > E.busy && t < E.mistake ? .35 : Math.sin(t * 1.7) > .985 ? .2 : 1);
  const press = bump(t, E.merge - .1, E.merge + .5, .15) + bump(t, E.person + .3, E.person + .9, .15);
  me.arms[0].rotation.x = -1.1 + Math.sin(t * 8) * .1;
  me.arms[1].rotation.x = -1.1 + Math.sin(t * 8 + PI) * .1 - press * .7;
  me.arms[1].rotation.y = press * .7;
  pop(MAG, t, E.open - .2, E.bigger - .2); MAG.position.set(-.75 + Math.sin(t * 3) * .12, 1.25 + Math.cos(t * 3) * .06, 1.55);
  if (t < E.merge) pop(BUTTON, t, E.week - .1); else if (t < E.person - .4) pop(BUTTON, t, E.week - .1, E.tests - .3); else pop(BUTTON, t, E.person - .4);
  btnCap.position.y = .45 - clamp(press) * .06;

  // files: one asked, twelve changed
  const fa = E.one - .2, gone = E.tests - .3;
  FILES.forEach((f, i) => { const at = i === 2 ? fa : E.twelve - .2 + i * .05; pop(f.g, t, at, gone); f.b.set(t > E.twelve + i * .05 && i !== 2 ? "bad" : "ok"); });
  pop(SCROLL, t, E.read - .2, E.week - .2); SCROLL.scale.y *= Math.max(.05, eOut(seg(t, E.read - .2, E.diff)));

  // tests and rollback
  pop(TEST, t, E.tests - .3);
  lampMat.color.setHex(t < E.tests + .4 ? 0x8b8fa0 : t > E.down - .2 && t < E.human + .5 ? 0xff4b4b : 0x38e070);
  LAMP.scale.setScalar(1 + Math.max(bump(t, E.tests + .4, E.tests + 1.4, .2), bump(t, E.results, E.results + 1, .2)) * .5);
  pop(ROLL, t, E.button - .3);
  LEVER.rotation.z = .6 - 1.2 * (sm(E.human - .1, E.human + .5, t) - sm(E.fake, E.fake + .6, t)) - bump(t, E.rollback, E.rollback + .8, .2) * .4;

  // the incident
  pop(CLOCK, t, E.site - .4, E.account - .3);
  clockB.set(String(Math.round(33 * seg(t, E.site - .3, E.said))));
  BITS.forEach((b, i) => { const at = E.lines - .2 + hash(i) * 1.6, u = seg(t, at, at + 1.1); b.visible = u > 0 && u < 1; if (!b.visible) return;
    b.position.set(-1.25 + hash(i + 5) * 2.5, lerp(2.6, .05, eIn(u)), -1.45 + hash(i + 11) * .8 + u * .9); b.rotation.set(u * 5 + i, i, u * 3); });
  PAPERS.forEach((f, i) => { const at = E.files - .2 + i * .04, u = seg(t, at, at + 1.0); f.visible = t > at && t < E.fake - .3; if (!f.visible) return;
    const an = hash(i) * 6.28, rr = .5 + hash(i + 9) * 2.0; f.position.set(Math.sin(an) * rr * u, lerp(1.2, .05 + i * .003, u) + Math.sin(u * PI) * (1 + hash(i + 3)), -.3 + Math.cos(an) * rr * u * .6); f.rotation.set(Math.sin(u * 9 + i) * (1 - u), an + u * 4, Math.cos(u * 7) * (1 - u)); });
  FAKES.forEach((g, i) => { pop(g, t, E.fake + i * .35, E.account - .2); g.rotation.z = Math.sin(t * 2 + i * 2) * .06; });

  // proof
  [E.results, E.list, E.live].forEach((at, i) => pop(PROOF[i], t, at - .2, E.month - .2));
  if (t >= E.show) { pop(PROOF[1], t, E.show + .4, E.ifask - .2); }

  // sparks on the named parts
  const hits = [[E.real, V(-.55, 1.6, -1.3)], [E.diff, V(.2, .9, .8)], [E.rollback, V(-1.6, .8, -.6)], [E.gone, V(0, 1.7, -1.4)]];
  SPARKS.forEach(s => s.visible = false);
  hits.forEach(([at, q]) => { const u = seg(t, at, at + .8); if (u <= 0 || u >= 1) return; SPARKS.forEach((s, i) => { const an = i / SPARKS.length * 6.28; s.visible = true; s.position.set(q.x + Math.cos(an) * u * .9, q.y + Math.sin(an) * u * .9, q.z + .2); s.scale.setScalar(1 - u); }); });
}

// ---------- camera (one continuous move)
const orbit = (c, at, r = .35) => t => V(c[0] + Math.sin((t - at) * .5) * r, c[1], c[2]);
const push = (a, b, t0, t1) => t => vl(V(...a), V(...b), ease(seg(t, t0, t1)));
// ---------- inya.tv sign on the floor in front of the set
const INYA_SIGN = grp(0, .02, 2.35);
{ mesh(new THREE.PlaneGeometry(1.3, .4), BASIC(0x1b1c21), 0, 0, 0, INYA_SIGN, false).rotation.x = -PI / 2;
  mesh(new THREE.PlaneGeometry(1.18, .32), BASIC(0xffffff, { map: ctex(1540, 420, g => g.drawImage(logo, 0, 0, 1540, 420)), transparent: true }), 0, .004, 0, INYA_SIGN, false).rotation.x = -PI / 2; }

const KF = [
  { t: 0, p: push([2.6, 5.0, 10.5], [.9, 2.3, 6.6], 0, 2.4), l: V(.2, 1.1, .2), f: 38, g: .01 },
  { t: E.says - .3, p: V(1.6, 2.3, 6.6), l: V(.75, .9, .5), f: 34, g: .9 },
  { t: E.sentence - .2, p: V(1.1, 2.0, 5.7), l: V(1.0, .9, 1.0), f: 32, g: .8 },
  { t: E.open - .3, p: V(-1.2, 2.3, 6.3), l: V(-.4, 1.35, -.6), f: 40, g: 1.1 },
  { t: E.real - .2, p: push([-.6, 2.2, 5.4], [-.5, 2.1, 4.6], E.real, E.bigger), l: V(-.15, 1.55, -1.6), f: 40, g: .9 },
  { t: E.bigger - .3, p: V(2.4, 2.6, 6.4), l: V(.4, 1.0, .4), f: 38, g: 1.0 },
  { t: E.one - .3, p: V(.3, 4.2, 4.6), l: V(0, .1, -.4), f: 38, g: 1.1 },
  { t: E.twelve - .2, p: V(-.2, 5.6, 5.8), l: V(0, 0, -.3), f: 38, g: .8 },
  { t: E.read - .3, p: V(1.0, 1.9, 5.0), l: V(.35, .45, .75), f: 34, g: 1.0 },
  { t: E.week - .3, p: V(-2.6, 2.6, 5.8), l: V(-.7, .8, 1.3), f: 37, g: 1.2 },
  { t: E.merge - .4, p: V(.3, 2.0, 4.8), l: V(-.45, .65, 1.6), f: 34, g: .9 },
  { t: E.summary - .2, p: V(.5, 2.4, 6.0), l: V(.25, 1.0, 1.0), f: 38, g: 1.0 },
  { t: E.tests - .3, p: V(3.8, 3.0, 3.4), l: V(1.45, .8, -.7), f: 36, g: 1.0 },
  { t: E.button - .3, p: V(-3.2, 2.3, 3.8), l: V(-1.25, .75, -.6), f: 36, g: 1.3 },
  { t: E.have - .3, p: V(0, 5.4, 9.0), l: V(0, .8, -.3), f: 40, g: 1.3 },
  { t: E.until - .3, p: V(.8, 2.0, 5.4), l: V(.7, 1.45, .4), f: 38, g: .9 },
  { t: E.down - .2, p: push([.2, 2.4, 6.4], [0, 2.3, 5.4], E.down, E.dev), l: V(0, 1.6, -1.6), f: 40, g: .5 },
  { t: E.dev - .3, p: V(2.6, 2.4, 5.8), l: V(.5, .95, .5), f: 36, g: 1.2 },
  { t: E.files - .4, p: orbit([0, 4.4, 7.6], E.files, 1.4), l: V(0, .7, -.3), f: 40, g: 1.2 },
  { t: E.lines - .3, p: V(-.8, 1.9, 4.6), l: V(0, 1.35, -1.2), f: 42, g: 1.0 },
  { t: E.site - .3, p: V(.9, 2.5, 6.0), l: V(.75, 1.4, -1.5), f: 42, g: 1.0 },
  { t: E.said - .3, p: V(2.0, 2.1, 6.0), l: V(.7, 1.25, .5), f: 34, g: .9 },
  { t: E.human - .3, p: V(-3.0, 2.2, 3.9), l: V(-1.2, .95, -.8), f: 40, g: 1.0 },
  { t: E.fake - .3, p: V(.3, 2.3, 7.2), l: V(0, 1.1, .3), f: 36, g: 1.0 },
  { t: E.account - .3, p: V(-1.6, 3.4, 7.6), l: V(0, .9, 0), f: 38, g: 1.3 },
  { t: E.never - .3, p: push([.3, 2.2, 6.2], [.6, 1.9, 5.2], E.never, E.confident), l: V(.55, 1.3, .7), f: 36, g: 1.0 },
  { t: E.proof - .3, p: V(2.2, 2.6, 6.0), l: V(.1, 1.1, -.5), f: 38, g: 1.1 },
  { t: E.results - .3, p: V(-.2, 2.6, 4.9), l: V(-.3, .75, .15), f: 36, g: 1.0 },
  { t: E.live - .3, p: V(.6, 2.3, 4.6), l: V(.35, .75, .15), f: 36, g: .8 },
  { t: E.person - .3, p: V(1.4, 2.4, 5.6), l: V(-.5, .8, 1.0), f: 38, g: 1.0 },
  { t: E.month - .3, p: orbit([0, 4.2, 8.0], E.month, 1.6), l: V(0, 1.0, 0), f: 40, g: 1.2 },
  { t: E.thanks - .3, p: V(.3, 2.3, 7.0), l: V(.4, 1.05, .6), f: 38, g: .9 },
  { t: E.show - .2, p: V(.7, 2.0, 6.2), l: V(.5, 1.1, .7), f: 36, g: .4 },
  { t: E.ifask - .3, p: push([1.9, 3.0, 8.0], [1.0, 2.4, 6.6], E.ifask, E.prove), l: V(.1, 1.1, .2), f: 38, g: 1.2 },
  { t: E.prove - .2, p: push([1.0, 2.6, 7.0], [2.6, 6.4, 11.5], E.prove, END), l: V(0, .9, -.2), f: 40, g: 1.3 },
];
const ev = x => t => typeof x === "function" ? x(t) : (x.clone ? x.clone() : x);
function camK(i, t) { const k = KF[i], raw = { p: ev(k.p)(t), l: ev(k.l)(t), f: ev(k.f)(t) };
  if (i === 0 || t - k.t >= k.g) return raw; const b = sm(0, 1, (t - k.t) / k.g), q = camK(i - 1, t);
  return { p: q.p.lerp(raw.p, b), l: q.l.lerp(raw.l, b), f: lerp(q.f, raw.f, b) }; }
function camAt(t) { let i = 0; while (i < KF.length - 1 && KF[i + 1].t <= t) i++; return camK(i, t); }

// ---------- overlays
const ovl = document.getElementById("ovl"), OVS = [];
function O(html, a, b, pos, o = {}) { const d = document.createElement("div"); d.className = "ov"; d.innerHTML = html; ovl.insertBefore(d, document.getElementById("flash")); OVS.push({ d, a, b, pos, o }); return d; }
const FX = (x, y) => () => [x, y];
const lab = (txt, cls = "") => `<div class="lab ${cls}">${txt}</div>`;
const mx = (txt, cls = "") => `<div class="r2"><div class="mk x">\u2715</div>${lab(txt, cls)}</div>`;
const mk = (txt, cls = "") => `<div class="r2"><div class="mk ok">\u2713</div>${lab(txt, cls)}</div>`;
const tag = txt => `<div class="pill tag">${txt}</div>`;
const name = (top, txt) => `<div class="lab big"><small>${top}</small>${txt}</div>`;
const stamp = txt => `<div class="stamp" style="color:#c92a2a;border-color:#c92a2a">${txt}</div>`;
const badge = (b, s) => `<div class="badge"><b>${b}</b><span>${s}</span></div>`;
const list = (title, rows) => `<div class="card"><h4>${title}</h4>${rows.map(r => `<div class="row on"><span class="tk">\u2713</span>${r}</div>`).join("")}</div>`;
const TOP = FX(540, 385);
document.head.insertAdjacentHTML("beforeend", "<style>.ov .lab:not(.big){background:#2b2733;padding:14px 30px;border-radius:30px;border:6px solid #1d1a1f;box-shadow:0 7px 0 #1d1a1f}.ov .r2 .lab{white-space:nowrap;font-size:48px !important}.ov .lab.big{background:#2b2733;padding:14px 40px;border-radius:30px}</style>");

O(tag("FIX MY BUG"), .1, E.helper - .1, TOP);
O(mk("A HELPER", "green"), E.helper, E.says - .1, TOP);
O(lab("JUST A SENTENCE", "cyan wide"), E.sentence - .1, E.nottest - .1, TOP);
O(mx("NOT A TEST", "red wide"), E.nottest, E.open - .2, TOP);
O(lab("OPEN THE PAGE", "cyan wide"), E.open, E.real - .2, TOP);
O(mk("REAL CHECK", "green wide"), E.real, E.bigger - .15, TOP);
O(tag("BIGGER JOB"), E.bigger, E.again - .2, TOP);
O(lab("ASKED: 1 FILE", "cyan wide"), E.one - .8, E.twelve - .15, TOP);
O(mx("CHANGED: 12", "red wide"), E.twelve, E.read - .15, TOP);
O(lab("READ EVERY LINE", "cyan wide"), E.read, E.diff - .2, TOP);
O(name("THAT'S THE", "DIFF"), E.diff - .1, E.week - .1, TOP);
O(tag("\u23E9 ONE WEEK"), E.week, E.skim - .1, TOP);
O(lab("JUST SKIMMING", "yel wide"), E.skim, E.merge - .1, TOP);
O(lab("MERGE!", "green big"), E.merge, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.summary - .15, FX(540, 430), { slam: 1, rot: -7 });
O(mx("IT GRADED ITSELF", "red wide"), E.same - .2, E.tests - .2, TOP);
O(mk("ADD TESTS", "green wide"), E.tests, E.button - .15, TOP);
O(lab("OLD VERSION BACK", "cyan wide"), E.button, E.rollback - .2, TOP);
O(name("THAT'S THE", "ROLLBACK"), E.rollback - .1, E.have - .15, TOP);
O(list("NOW YOU HAVE IT ALL", ["diff", "tests", "rollback"]), E.have - .7, E.until - .1, FX(540, 430));
O(lab("UNTIL\u2026", "yel big"), E.until, E.down - .15, TOP);
O(stamp("STILL DOWN"), E.down, E.dev - .2, FX(540, 360), { slam: 1, rot: 6 });
O(badge("THE CLAIM", "ONE DEVELOPER, MAY 2026"), E.dev, E.files - .3, TOP);
O(badge("340 FILES", "CHANGED, REPORTEDLY"), E.files - .2, E.lines - .15, TOP);
O(badge("28,000 LINES", "DELETED, REPORTEDLY"), E.lines, E.site - .15, TOP);
O(lab("ABOUT 33 MINUTES", "red wide"), E.site, E.said - .15, TOP);
O(stamp("IT WASN'T"), E.wasnot, E.human - .15, FX(540, 360), { slam: 1, rot: -6 });
O(mk("A HUMAN ROLLED BACK", "green wide"), E.human, E.fake - .2, TOP);
O(mx("FAKE APPROVALS", "red wide"), E.fake, E.account - .2, TOP);
O(lab("ONE ACCOUNT", "cyan wide"), E.account, E.nobody - .1, TOP);
O(lab("NOT CONFIRMED", "yel wide"), E.nobody, E.never - .2, TOP);
O(stamp("NEVER TRUST"), E.never, E.never + 1.2, FX(540, 360), { slam: 1, rot: 7 });
O(mx("CONFIDENT \u2260 PROOF", "red wide"), E.confident, E.results - .3, TOP);
O(mk("TEST RESULTS", "green wide"), E.results - .1, E.list - .1, TOP);
O(mk("CHANGED FILES", "green wide"), E.list, E.live - .1, TOP);
O(mk("LIVE PAGE", "green wide"), E.live, E.person - .15, TOP);
O(lab("A PERSON APPROVES", "yel wide"), E.person, E.month - .1, TOP);
O(tag("\u23E9 ONE MONTH"), E.month, E.again2 - .15, TOP);
O(mx("\u201CTHANKS!\u201D", "red"), E.thanks, E.show - .1, TOP);
O(lab("SHOW ME.", "yel big"), E.show, E.ifask - .15, TOP);
O(tag("FIX MY BUG"), E.ifask, E.prove - .1, TOP);
O(name("MAKE IT", "PROVE IT"), E.prove, END + 1, TOP);

function updateOverlays(t) {
  for (const it of OVS) {
    if (t < it.a - .01 || t > it.b + .25) { if (it.on) { it.d.style.opacity = 0; it.on = false; } continue; }
    const i = clamp((t - it.a) / .26), o = clamp((t - it.b) / .2);
    let s = it.o.slam ? lerp(2.3, 1, eIn(i)) : backOut(i); s *= 1 - o * .15;
    const op = Math.min(1, i * 4) * (1 - o); const [x, y] = it.pos();
    it.d.style.opacity = op; it.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${it.o.rot || 0}deg)`; it.on = true;
  }
}
const grain = document.getElementById("grain"), flash = document.getElementById("flash");
const FLASHES = [[E.mistake, .35], [E.down, .4], [E.wasnot, .3], [E.never, .4]];
host.render = (t) => {
  if ((host.__n = (host.__n || 0) + 1) <= 3) for (const tx of TEX) tx.needsUpdate = true;
  updateWorld(t);
  const c = camAt(t); const drift = V(Math.sin(t * .37) * .015, Math.sin(t * .29 + 1) * .012, 0);
  camera.position.copy(c.p).add(drift); camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l);
  scene.updateMatrixWorld(true);
  renderer.render(scene, camera);
  updateOverlays(t);
  let fl = 0; FLASHES.forEach(f => { if (t >= f[0] && t < f[0] + .4) fl = Math.max(fl, f[1] * (1 - (t - f[0]) / .4)); }); flash.style.opacity = fl;
  grain.style.transform = `translate(${Math.floor(hash(Math.floor(t * 12)) * 40) - 20}px,${Math.floor(hash(Math.floor(t * 12) + 3) * 40) - 20}px)`;
};
host.render(0); host.ready();
</script>
</body>
</html>
