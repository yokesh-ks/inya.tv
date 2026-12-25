// ================= SWAP DATABASE: two drums, a shop, orders flowing, history filling =================
flat(80, 80, 0xd9ccd2, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe3d8dd, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const drum = (x, col, label) => { const g = grp(x, 0, -.1); const rows = [0, 1, 2].map(i => cyl(.36, .36, .24, M(col), 0, .17 + i * .28, 0, g)); textPlane(label, .55, .18, 0, 1.05, .2, g, "#fffdf4", "#1d1a1f", 90); return { g, rows }; };
const OLD = drum(-.65, 0x8a8f9e, "old"), NEW = drum(.65, 0x38a870, "new");
const SHOP = grp(0, 0, 1.0); box(.5, .36, .3, M(0xf2a65a), 0, .2, 0, SHOP, .03); textPlane("shop", .36, .14, 0, .25, .16, SHOP, "#fffdf4", "#1d1a1f", 90);
const ORD = Array.from({ length: 4 }, () => box(.16, .16, .16, M(0xffcf3f), 0, 0, 0, scene, .02));
const HIST = Array.from({ length: 2 }, () => box(.18, .1, .18, M(0x4f8ef0), 0, 0, 0, scene, .01));
const SAME = board(.85, .42, 320, 160, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "match \u2713", w / 2, h / 2 + 4, 56, "#14663a"); }, 0, 1.6, 0, scene, "");
const BACK = board(.9, .42, 340, 160, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "\u21A9 go back", w / 2, h / 2 + 4, 52, "#1d1a1f"); }, 0, 1.6, 0, scene, "");
const OFF = textPlane("OFF", .5, .2, -.65, .5, .35, scene, "#e5484d", "#ffffff", 110);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.vanish, E.keep - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const offline = t > E.off && t < E.keep - .2;
  OLD.rows.forEach(r => r.material = M(offline || t > E.end + .4 ? 0x55535c : 0x8a8f9e));
  OFF.visible = offline || t > E.end + .4;
  const filled = t < E.both ? (t > E.vanish - 2 && t < E.keep ? 1 : 0) : t < E.history + .8 ? 1 : t < E.compare - .4 ? 2 : 3;
  NEW.rows.forEach((r, i) => r.visible = i < filled);
  ORD.forEach((o, i) => {
    const p = (t * .8 + i / 4) % 1; const lost = offline && t > E.vanish - .2;
    const toNew = (t > E.read && i % 1 === 0) || (t > E.both && i % 2);
    const tx = toNew ? .65 : -.65;
    o.visible = t < E.end + .4;
    if (lost) o.position.set(-.1 + i * .08, Math.max(.1, .9 - ((t * 1.2 + i / 4) % 1) * .9), .8 - ((t * 1.2 + i / 4) % 1) * .3);
    else o.position.set(lerp(0, tx, p), .4 + Math.sin(p * PI) * .7, lerp(1.0, .1, p));
    o.material = M(lost ? 0xe5484d : 0xffcf3f);
  });
  HIST.forEach((h, i) => { h.visible = t > E.history && t < E.compare - .3; const p = (t * 1.3 + i / 2) % 1; h.position.set(lerp(-.65, .65, p), 1.0 + Math.sin(p * PI) * .5, -.1); });
  pop(SAME, t, E.compare - .1, E.read - .2); pop(BACK, t, E.back - .2, E.end - .3);
  sparks(t, [[E.both, V(.65, .9, .2)], [E.compare + .4, V(0, 1.6, .3)], [E.read, V(.65, 1.0, .3)], [E.end + .5, V(.65, .9, .3)]]);
}

const KF = [
  { t: 0, p: push([1.0, 2.6, 6.4], [-1.0, 2.4, 5.4], 0, 2.4), l: V(0, .5, .2), f: 40, g: .01 },
  { t: E.vanish - .4, p: V(0, 2.8, 7.0), l: V(0, .5, .2), f: 41, g: 1.0 },
  { t: E.keep - .3, p: V(-.7, 2.8, 7.0), l: V(0, .5, .1), f: 41, g: 1.0 },
  { t: E.history - .3, p: V(0, 3.0, 7.2), l: V(0, .6, 0), f: 41, g: 1.0 },
  { t: E.read - .3, p: V(.8, 2.8, 7.0), l: V(.1, .5, .1), f: 41, g: 1.0 },
  { t: E.end - .6, p: push([0, 2.8, 7.2], [1.2, 3.6, 9.0], E.end - .6, END), l: V(0, .5, .1), f: 40, g: 1.2 },
];

O(tag("OFF, COPY, ON"), .1, E.vanish - .3, TOP);
O(mx("ORDERS VANISH", "red wide"), E.vanish - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.keep - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("KEEP IT RUNNING", "green wide"), E.keep - .1, E.both - .25, TOP);
O(mk("1. WRITE TO BOTH", "green wide"), E.both - .2, E.history - .25, TOP);
O(mk("2. FILL HISTORY", "green wide"), E.history - .2, E.compare - .25, TOP);
O(mk("3. COMPARE", "green wide"), E.compare - .2, E.read - .25, TOP);
O(mk("4. READ FROM NEW", "green wide"), E.read - .2, E.watch - .25, TOP);
O(mk("WATCH CLOSELY", "green wide"), E.watch - .2, E.back - .25, TOP);
O(mk("KEEP A WAY BACK", "green wide"), E.back - .2, E.end - .4, TOP);
O(name("ONLY THEN,", "SWITCH IT OFF"), E.end - .3, END + 1, TOP);
const FLASHES = [[E.vanish, .4], [E.mistake, .3]];
