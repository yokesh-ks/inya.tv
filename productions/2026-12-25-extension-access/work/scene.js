// ================= EXTENSION: a puzzle-piece add-on with beams to bank, mail, form and shop =================
flat(80, 80, 0xe0d0c8, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe9dbd4, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const ADD = grp(0, 0, .7); box(.55, .5, .3, M(0x8d86b8), 0, .4, 0, ADD, .08); sph(.13, M(0x8d86b8), 0, .72, 0, ADD); sph(.13, M(0x8d86b8), .33, .4, 0, ADD); textPlane("add-on", .45, .16, 0, .4, .17, ADD, "#fffdf4", "#1d1a1f", 90);
const page = (label, col, x, y, z) => board(.66, .52, 250, 195, (g, w, h) => { card(g, w, h, "#fffdf4"); g.fillStyle = col; g.fillRect(12, 12, w - 24, 50); word(g, label, w / 2, 37, 36, "#fff"); [95, 130, 165].forEach(v => { g.fillStyle = "#c9c4bb"; g.fillRect(30, v - 8, w - 60, 14); }); }, x, y, z, scene, "");
const BANK = page("bank", "#c92a2a", -.82, 1.35, -.3), MAIL = page("email", "#2e3a5c", 0, 1.95, -.6), FORM = page("form", "#8d86b8", .82, 1.35, -.3), SHOP = page("shop", "#38a870", .9, .45, .5);
const line = (to) => { const m = box(.035, .035, 1, BASIC(0xd83b46), 0, 0, 0, scene, 0, false); const a = V(0, .55, .7); m.position.copy(a).add(to).multiplyScalar(.5); m.lookAt(to); m.scale.z = a.distanceTo(to); return m; };
const LB = line(V(-.82, 1.35, -.3)), LM = line(V(0, 1.95, -.6)), LF = line(V(.82, 1.35, -.3)), LS = line(V(.9, .45, .5));
const CLICK = board(.95, .4, 360, 150, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "\uD83D\uDC46 on click", w / 2, h / 2 + 4, 56, "#fff"); }, -.2, 2.5, 0, scene, "");
const OWNER = board(.95, .4, 360, 150, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "new owner", w / 2, h / 2 + 4, 56, "#1d1a1f"); }, -.45, .45, 1.2, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.bank, E.need - .2, .3) * .55, bump(t, E.mistake, E.remove - .2, .3) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  ADD.position.y = Math.sin(t * 2.4) * .03;
  const back = t > E.back, click = t > E.click && t < E.shop, shop = t > E.shop;
  const gone = t > E.remove + .4;
  LB.visible = t > E.yes && t < E.back + .2; LM.visible = t > E.email && t < E.back + .7; LF.visible = t > E.type && t < E.click;
  LS.visible = (t > E.yes && t < E.click) || (shop && !gone);
  [LB, LM, LF, LS].forEach(l => l.material.color.setHex(shop && l === LS ? 0x38a870 : 0xd83b46));
  pop(CLICK, t, E.click - .1, E.shop - .2); pop(OWNER, t, E.mistake, E.remove - .2);
  ADD.visible = !(t > E.remove + .4 && t < E.least - .3); ADD.scale.setScalar(t > E.least - .3 ? .85 : 1);
  if (t > E.mistake && t < E.remove) ADD.children.forEach(c => c.rotation.z = Math.sin(t * 22) * .08); else ADD.children.forEach(c => c.rotation.z = 0);
  sparks(t, [[E.yes, V(0, .7, 1.0)], [E.bank, V(-.82, 1.35, -.2)], [E.back + .7, V(0, 1.2, 0)], [E.remove + .4, V(0, .5, .9)], [E.least, V(0, .7, .9)]]);
}

const KF = [
  { t: 0, p: push([1.0, 2.4, 6.0], [-.6, 2.2, 5.0], 0, 2.4), l: V(0, .8, .2), f: 40, g: .01 },
  { t: E.bank - .4, p: V(-.8, 2.6, 7.0), l: V(0, .9, 0), f: 41, g: 1.0 },
  { t: E.need - .3, p: V(.6, 2.6, 7.2), l: V(0, .9, 0), f: 41, g: 1.0 },
  { t: E.click - .3, p: V(0, 2.6, 7.2), l: V(0, 1.1, 0), f: 41, g: 1.0 },
  { t: E.mistake - 1.0, p: V(-.4, 2.6, 6.8), l: V(0, .8, .3), f: 40, g: 1.0 },
  { t: E.least - .5, p: push([0, 2.6, 7.0], [1.2, 3.2, 8.6], E.least - .5, END), l: V(0, .8, .2), f: 40, g: 1.2 },
];

O(tag("READ ALL YOUR SITES? YES"), .1, E.bank - .5, TOP);
O(mx("IT SEES YOUR BANK", "red wide"), E.bank - .4, E.email - .2, TOP);
O(mx("AND WHAT YOU TYPE", "red wide"), E.email - .1, E.need - .2, TOP);
O(lab("NEEDS ALL THAT? NO", "yel wide"), E.need - .1, E.back - .2, TOP);
O(mk("TAKE IT BACK", "green wide"), E.back - .1, E.click - .2, TOP);
O(mk("ONLY ON CLICK", "green wide"), E.click - .1, E.shop - .2, TOP);
O(mk("ONLY CHOSEN SITES", "green wide"), E.shop - .1, E.mistake - 1.2, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.remove - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("REMOVE UNUSED ONES", "green"), E.remove - .1, E.least - .4, TOP);
O(name("GIVE IT THE LEAST", "IT NEEDS"), E.least - .3, END + 1, TOP);
const FLASHES = [[E.bank, .4], [E.mistake, .35]];
