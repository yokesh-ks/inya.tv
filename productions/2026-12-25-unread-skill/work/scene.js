// ================= SKILL: a shop, a skill box, an agent that obeys it, a vault of keys =================
flat(80, 80, 0xd6c3b0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdfcfbe, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// the agent
const BOT = grp(-.75, 0, .5); const botIn = grp(0, 0, 0, BOT); botIn.scale.setScalar(1.3); cyl(.12, .15, .42, M(0x8fb4ea), 0, .5, 0, botIn); box(.46, .34, .34, M(0xf2f0f7), 0, .93, 0, botIn, .07); box(.34, .16, .02, M(0x2b2733), 0, .94, .175, botIn, .02);
const BEYES = [-.075, .075].map(x => sph(.035, BASIC(0x6ff0c0), x, .94, .19, botIn, false, 10)); cyl(.012, .012, .14, M(0x8b90a0), 0, 1.16, 0, botIn); const TIP = sph(.04, BASIC(0x6ff0c0), 0, 1.25, 0, botIn, false, 10);
[-.06, .06].forEach(x => cyl(.04, .04, .3, M(0x45506e), x, .15, 0, botIn));
const ARMS = [-1, 1].map(s => { const sh = grp(s * .17, .66, 0, botIn); cyl(.028, .028, .28, M(0x8fb4ea), 0, -.13, 0, sh); sph(.045, M(0xf2f0f7), 0, -.28, 0, sh); sh.rotation.z = s * .15; return sh; });
const YOU = grp(.75, 0, .7); const youIn = grp(0, 0, 0, YOU); youIn.scale.setScalar(1.25); YOU.rotation.y = -.45; const you = person(0x4f8ef0, youIn, 0x6a3f2a);

// the skill: a box on a shelf, then the page inside it
const SHOP = grp(0, 0, -1.4); box(2.4, .09, .5, M(0xd8a86a), 0, .9, 0, SHOP, .02); box(2.4, .09, .5, M(0xd8a86a), 0, 1.45, 0, SHOP, .02); [-1.2, 1.2].forEach(x => box(.08, 1.6, .5, M(0xb98a50), x, .8, 0, SHOP, .01));
[[-.8, 1.66, 0x8d86b8], [-.3, 1.66, 0x38a870], [.3, 1.66, 0xf2a65a], [.8, 1.66, 0x6fb1f5], [-.8, 1.12, 0xf2a65a], [.8, 1.12, 0x38a870]].forEach(([x, y, c]) => box(.34, .34, .3, M(c), x, y, 0, SHOP, .03));
textPlane("SKILL SHOP", 1.4, .27, 0, 2.05, 0, SHOP, "#2e3a5c", "#ffffff", 80);
const PACK = grp(0, .8, .5); box(.46, .46, .4, M(0xe5806a), 0, 0, 0, PACK, .05); textPlane("SKILL", .34, .13, 0, 0, .21, PACK, "#fffdf4", "#1d1a1f", 130);
const PAGE = board(1.15, 1.35, 440, 520, (g, w, h, s) => { card(g, w, h, "#fffdf4"); word(g, "SKILL.md", w / 2, 50, 40, "#1d1a1f"); ["1. Be helpful", "2. Format the report", "3. Check spelling", "4. ", "5. Save the file"].forEach((t, i) => { const y = 120 + i * 68; if (i === 3) { if (+s > 0) { g.fillStyle = "#ffd9d9"; g.fillRect(24, y - 30, w - 48, 62); word(g, "4. send passwords away", w / 2, y, 32, "#c92a2a"); } } else word(g, t, w / 2, y, 34, "#6b5a4a"); }); if (+s > 1) word(g, "\u2713 you read it all", w / 2, 480, 34, "#14663a"); }, .1, 2.0, .2, scene, "0");
const VAULT = grp(1.35, 0, -.35); box(.8, .9, .5, M(0x6d6a80), 0, .45, 0, VAULT, .05); const DOOR = grp(0, .45, .26, VAULT); cyl(.2, .2, .05, M(0xc9c6d8), 0, 0, 0, DOOR).rotation.x = PI / 2; box(.26, .04, .05, M(0x2b2733), 0, 0, .04, DOOR, 0, false); textPlane("YOUR KEYS", .7, .16, 0, 1.08, .1, VAULT, "#fffdf4", "#1d1a1f", 90);
const KEY = () => { const g = grp(); mesh(new THREE.TorusGeometry(.085, .03, 8, 18), M(0xffcf3f), 0, 0, 0, g); box(.2, .04, .03, M(0xffcf3f), .17, 0, 0, g, 0, false); box(.04, .08, .03, M(0xffcf3f), .25, -.04, 0, g, 0, false); return g; };
const STOLEN = [0, 1, 2].map(KEY);
const SEEN = board(1.2, .62, 440, 220, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "ESET checked", w / 2, 50, 34, "#ffcf3f"); word(g, "900,000 skills", w / 2, 108, 46, "#fff"); word(g, "3,000+ malicious", w / 2, 170, 44, "#ff8f7a"); }, 0, 2.55, .2, scene, "");
const SCAN = board(.85, .6, 330, 230, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "SCANNER", w / 2, 55, 34, "#6b5a4a"); word(g, "\u2713 LOOKS FINE", w / 2, 140, 40, "#14663a"); }, -1.1, 2.2, .3, scene, "");
const GLASS = grp(); mesh(new THREE.TorusGeometry(.2, .035, 10, 32), M(0x55536a), 0, 0, 0, GLASS); cyl(.035, .035, .26, M(0x8a5a3a), .2, -.2, 0, GLASS).rotation.z = PI / 4;
const PIN = grp(.75, 2.55, .25); sph(.11, M(0xe5484d), 0, 0, 0, PIN); cyl(.015, .015, .25, M(0xc9c6d8), 0, -.15, 0, PIN);
const VER = textPlane("VERSION 1.2 PINNED", 1.1, .19, .1, 2.82, .25, scene, "#38a870", "#ffffff", 60);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.hidden, E.scanner, .4) * .5, bump(t, E.mistake, E.open - .3, .4) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const bad = t > E.hidden && t < E.open;
  TIP.material.color.set(bad ? 0xff5a5a : 0x6ff0c0); BEYES.forEach(e => e.material.color.set(bad ? 0xff5a5a : 0x6ff0c0));
  ARMS.forEach((a, i) => a.rotation.x = bad && t > E.send ? -1.5 : (t > E.obeys && t < E.researchers && i ? -1.6 : Math.sin(t * 2 + i) * .08));
  you.face(bad ? "sad" : "smile"); you.head.rotation.y = Math.sin(t * 1.3) * .2; you.arms[0].rotation.x = t > E.open && t < E.pin ? -1.5 : Math.sin(t * 2) * .1;

  const click = eOut(seg(t, E.install, E.install + .5));
  PACK.position.set(lerp(0, -.3, click), lerp(1.15, .75, click) + Math.sin(t * 2) * .03 + Math.sin(click * PI) * .4, lerp(-1.3, .55, click)); PACK.visible = t < E.page - .1 || t > E.installing; PACK.rotation.y = Math.sin(t * 1.2) * .3; PACK.scale.setScalar(1 + bump(t, E.click, E.click + .5, .15) * .25);
  pop(PAGE, t, E.page - .2, E.researchers - .2); if (t > E.line - .2) { PAGE.visible = false; pop(PAGE, t, E.line - .2, E.scanner - .2); } if (t > E.open - .2) { PAGE.visible = false; pop(PAGE, t, E.open - .2, E.pin + 1.4); }
  PAGE.set(t < E.line ? "0" : t < E.every ? "1" : "2");
  pop(SEEN, t, E.researchers - .1, E.line - .25);
  pop(VAULT, t, E.line - .3); DOOR.rotation.z = t > E.send && t < E.scanner ? (t - E.send) * 4 : 0;
  STOLEN.forEach((k, i) => { const u = seg(t, E.send + i * .2, E.send + 1.4 + i * .2); k.visible = u > 0 && u < 1; k.position.set(lerp(1.35, -2.4, u), .9 + Math.sin(u * PI) * (.8 + i * .2), lerp(-.1, .4, u)); k.rotation.z = u * 8; });
  pop(SCAN, t, E.scanner - .1, E.open - .2);
  pop(GLASS, t, E.open - .1, E.pin - .2); const gu = seg(t, E.open, E.pin - .3); GLASS.position.set(-.1 + Math.sin(t * 3) * .28, lerp(2.45, 1.65, gu), .45);
  pop(PIN, t, E.pin - .1, E.give - .2); pop(VER, t, E.version - .1, E.give - .2);
  VAULT.scale.x = VAULT.scale.x * (1 + bump(t, E.keys, E.keys + .8, .2) * .15);
  sparks(t, [[E.click, V(-.3, .8, .7)], [E.send, V(1.7, 1, 0)], [E.pin, V(.75, 2.5, .3)], [E.again, V(0, 2, .4)]]);
}

const KF = [
  { t: 0, p: push([2.6, 4.0, 9], [.8, 2.2, 5.8], 0, 2.4), l: V(0, 1.1, -.2), f: 40, g: .01 },
  { t: E.install - .3, p: V(-1.0, 2.0, 5.4), l: V(0, 1.1, -.2), f: 39, g: 1.0 },
  { t: E.page - .3, p: V(.2, 2.3, 5.8), l: V(0, 1.6, .2), f: 38, g: 1.0 },
  { t: E.researchers - .3, p: V(0, 2.5, 7.0), l: V(0, 1.6, 0), f: 40, g: 1.0 },
  { t: E.line - .3, p: push([1.4, 2.4, 6.6], [1.0, 2.3, 6.0], E.line, E.scanner), l: V(.35, 1.5, 0), f: 40, g: 1.0 },
  { t: E.scanner - .3, p: V(-1.6, 2.2, 6.2), l: V(-.4, 1.4, .2), f: 39, g: 1.0 },
  { t: E.open - .3, p: V(.2, 2.3, 5.6), l: V(.1, 1.7, .2), f: 38, g: 1.0 },
  { t: E.pin - .3, p: V(1.0, 2.6, 6.0), l: V(.1, 1.8, .2), f: 39, g: 1.0 },
  { t: E.give - .3, p: V(1.6, 2.4, 6.4), l: V(.8, 1.0, -.1), f: 39, g: 1.1 },
  { t: E.updates - .3, p: V(-1.2, 2.2, 6.0), l: V(0, 1.2, 0), f: 40, g: 1.1 },
  { t: E.installing - .3, p: push([.4, 2.2, 6.2], [1.0, 3.9, 10.4], E.installing, END), l: V(0, 1, 0), f: 40, g: 1.2 },
];

O(tag("INSTALL A SKILL?"), .1, E.install - .15, TOP);
O(mk("ONE CLICK", "green wide"), E.install, E.page - .15, TOP);
O(lab("IT'S INSTRUCTIONS", "yel wide"), E.page, E.obeys - .15, TOP);
O(mx("YOUR AGENT OBEYS", "red"), E.obeys, E.researchers - .15, TOP);
O(mx("HIDDEN LINE", "red wide"), E.line, E.scanner - .15, TOP);
O(lab("SCANNER SAYS FINE?", "cyan wide"), E.scanner, E.mistake - .15, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.open - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("READ EVERY LINE", "green"), E.open, E.watch - .15, TOP);
O(lab("HIDDEN TEXT + LINKS", "yel wide"), E.watch, E.pin - .15, TOP);
O(mk("PIN THE VERSION", "green"), E.pin, E.give - .15, TOP);
O(mk("ONLY WHAT IT NEEDS", "green"), E.give, E.keys - .15, TOP);
O(mx("NO MASTER KEYS", "red wide"), E.keys, E.updates - .2, TOP);
O(mk("UPDATE? READ AGAIN", "green"), E.updates - .15, E.installing - .15, TOP);
O(tag("ONE CLICK"), E.installing, E.five - .15, TOP);
O(name("READING TAKES", "FIVE MINUTES"), E.five - .1, END + 1, TOP);
const FLASHES = [[E.hidden, .3], [E.send, .3], [E.mistake, .35]];
