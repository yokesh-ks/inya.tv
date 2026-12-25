// ================= JSON.PARSE: a reader, a safety net, a nested message, a cracked memory =================
flat(80, 80, 0xc8c3da, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd3cee4, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// the server with a reader mouth
const SRV = grp(.55, 0, -.4); box(1.1, 1.3, .7, M(0x55607e), 0, .65, 0, SRV, .06); box(.7, .14, .05, M(0x2b2733), 0, .72, .36, SRV, .01, false); [0, 1, 2].forEach(k => sph(.045, BASIC(0x6ff0c0), -.25 + k * .18, 1.12, .37, SRV, false, 8)); textPlane("JSON.parse", .9, .18, 0, .42, .37, SRV, "#fffdf4", "#1d1a1f", 90);
// memory blocks on top
const MEM = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const b = box(.22, .18, .22, M(0x6fb1f5), -.39 + i * .26, 1.45 + j * .21, 0, SRV, .02); MEM.push(b); }
const MEMLBL = grp(.55, 2.1, -.4); textPlane("MEMORY", .7, .17, 0, 0, 0, MEMLBL, "#2e3a5c", "#ffffff", 90);
const NET = board(1.0, .4, 400, 160, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "try { } catch", w / 2, h / 2 + 4, 54, "#fff"); }, -.35, 1.1, .5, scene, "");
// messages
const MSG = (n, col) => { const g = grp(); let s = .46; for (let k = 0; k < n; k++) { box(s, s * .72, .05 + k * .001, M(k % 2 ? 0xfffdf4 : col), 0, 0, k * .035, g, .01); s *= .8; } return g; };
const OK = MSG(1, 0xfffdf4), BAD = MSG(6, 0xe5484d);
const ERR = board(.95, .5, 380, 200, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "SyntaxError", w / 2, 75, 58, "#c92a2a"); word(g, "looks normal", w / 2, 145, 36, "#6b5a4a"); }, -.35, 1.95, .2, scene, "");
const BADGUY = grp(-1.5, 0, .5); BADGUY.rotation.y = .7; const bg = person(0x2b2733, BADGUY, 0x1d1a1f); BADGUY.scale.setScalar(1.1);
const VER = board(1.4, .7, 520, 260, (g, w, h, s) => { card(g, w, h, +s ? "#38a870" : "#e5484d"); word(g, +s ? "Node 26.15.1" : "Node 26.15.0", w / 2, 100, 70, "#fff"); word(g, +s ? "patched" : "affected", w / 2, 195, 50, "#fff"); }, -.2, 2.55, -.2, scene, "0");
const OTHER = board(1.3, .55, 480, 200, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "Node 24 and 22", w / 2, 68, 58, "#14663a"); word(g, "not affected", w / 2, 145, 44, "#14663a"); }, -.3, 2.55, -.2, scene, "");
const GATE = grp(-.75, 0, -.1); box(.1, 1.2, .1, M(0xffcf3f), 0, .6, -.35, GATE, .01); box(.1, 1.2, .1, M(0xffcf3f), 0, .6, .35, GATE, .01); box(.12, .12, .85, M(0xffcf3f), 0, 1.22, 0, GATE, .01); textPlane("SIZE LIMIT", .8, .17, 0, 1.45, .4, GATE, "#ffcf3f", "#1d1a1f", 80);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.damaged, E.fix - .2, .4) * .65, bump(t, E.nested, E.catch2, .4) * .3);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  pop(NET, t, E.wrap - .2, E.upgrade - .1);
  const u1 = sm(E.comes - .4, E.comes + .9, t); OK.visible = t > E.comes - .4 && t < E.node; OK.position.set(lerp(-2.0, .1, u1), lerp(1.5, .72, u1), .55); OK.scale.setScalar(1 - .5 * sm(E.comes + 1, E.comes + 1.5, t));
  const u2 = sm(E.nested - .6, E.rejects, t); BAD.visible = t > E.node && t < E.catch2 + .3; BAD.position.set(lerp(-1.7, .45, u2), lerp(1.7, .72, u2), lerp(1.0, .1, u2)); BAD.rotation.z = Math.sin(t * 7) * .12; BAD.scale.setScalar(t > E.rejects ? 1 - .6 * sm(E.rejects, E.rejects + .5, t) : 1.15);
  pop(ERR, t, E.error - .25, E.damaged - .1);
  const broke = t > E.damaged && t < E.upgrade;
  MEM.forEach((b, i) => { b.material = broke && i % 3 !== 1 ? M(0xe5484d) : M(0x6fb1f5); const k = broke ? sm(E.damaged, E.damaged + .4, t) : 0; b.rotation.z = ((i * 7) % 5 - 2) * .22 * k; b.position.y = 1.45 + Math.floor(i / 4) * 0 + (i % 2) * .21 + (broke ? Math.sin(t * 20 + i) * .015 : 0); });
  SRV.position.x = .55 + (t > E.crash && t < E.code ? Math.sin(t * 50) * .06 : 0); SRV.rotation.z = -.1 * bump(t, E.crash, E.code, .2);
  pop(BADGUY, t, E.attacker - .3, E.fix - .1); bg.face("sly"); bg.arms[1].rotation.x = -1.4;
  pop(VER, t, E.upgrade - .15, E.limit - .2); VER.set(t > E.later - .2 ? "1" : "0");
  SRV.scale.y = 1 - .25 * bump(t, E.restart, E.restart + .7, .25);
  pop(GATE, t, E.limit - .1, E.older - .1);
  pop(OTHER, t, E.older - .1);
  sparks(t, [[E.comes + .9, V(.1, .8, .6)], [E.damaged, V(.55, 1.7, 0)], [E.crash, V(.55, .9, .1)], [E.later, V(-.2, 2.4, 0)], [E.restart + .5, V(.55, .9, .1)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.6, 8.4], [-1.0, 2.2, 5.6], 0, 2.6), l: V(0, 1.1, 0), f: 39, g: .01 },
  { t: E.node - .3, p: V(1.4, 2.4, 6.2), l: V(0, 1.2, 0), f: 39, g: 1.0 },
  { t: E.rejects - .3, p: V(-.8, 2.2, 5.6), l: V(-.1, 1.3, 0), f: 38, g: 1.0 },
  { t: E.damaged - .3, p: V(.9, 2.6, 4.8), l: V(.35, 1.4, -.3), f: 38, g: 1.0 },
  { t: E.crash - .3, p: V(-.9, 2.4, 6.4), l: V(-.2, 1.0, 0), f: 40, g: 1.0 },
  { t: E.fix - .3, p: V(0, 2.6, 6.6), l: V(0, 1.5, -.2), f: 40, g: 1.0 },
  { t: E.restart - .3, p: V(1.2, 2.4, 6.0), l: V(0, 1.2, -.2), f: 39, g: 1.0 },
  { t: E.older - .3, p: V(0, 2.6, 6.4), l: V(0, 1.5, -.2), f: 40, g: 1.0 },
  { t: E.safe - .5, p: push([0, 2.6, 6.4], [1.0, 3.6, 9.4], E.safe - .5, END), l: V(0, 1.3, -.2), f: 40, g: 1.2 },
];

O(tag("BROKEN MESSAGE? TRY/CATCH"), .1, E.comes - .15, TOP);
O(mk("CAUGHT IT", "green wide"), E.comes, E.node - .15, TOP);
O(lab("NOT THIS ONE", "yel wide"), E.node, E.nested - .15, TOP);
O(mx("NESTED AND BROKEN", "red wide"), E.nested, E.error - .2, TOP);
O(lab("LOOKS FINE...", "cyan wide"), E.fine, E.damaged - .15, TOP);
O(stamp("MEMORY DAMAGED"), E.damaged, E.crash - .15, FX(540, 370), { slam: 1, rot: -5 });
O(mx("CRASH", "red wide"), E.crash, E.code - .2, TOP);
O(lab("ATTACKER CODE, IN SOME SETUPS", "red big"), E.code - .15, E.catch2 - .2, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.fix - .2, FX(540, 370), { slam: 1, rot: 6 });
O(lab("CATCHES ERROR, NOT DAMAGE", "yel wide"), E.damage2 - .6, E.fix - .15, TOP);
O(mk("UPGRADE NODE", "green"), E.upgrade - .1, E.restart - .15, TOP);
O(mk("RESTART EVERYTHING", "green"), E.restart, E.limit - .15, TOP);
O(mk("LIMIT REQUEST SIZE", "green"), E.limit, E.older - .15, TOP);
O(name("CAUGHT IS NOT", "SAFE"), E.safe - .9, END + 1, TOP);
const FLASHES = [[E.damaged, .45], [E.crash, .35], [E.mistake, .3]];
