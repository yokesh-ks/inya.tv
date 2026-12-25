// ================= OLD BANK CODE: old tower of blocks, new tower, requests flowing, slices moving =================
flat(80, 80, 0xd3d8c4, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdee2d1, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

textPlane("old code", .75, .2, -.65, 1.62, -.2, scene, "#8a6d3b", "#ffffff", 90);
const NEWL = textPlane("new code", .75, .2, .65, 1.62, -.2, scene, "#38a870", "#ffffff", 90);
const BL = Array.from({ length: 4 }, (_, i) => box(.72, .3, .45, M(0xc9a15a), -.65, .17 + i * .34, -.2, scene, .03));
const NB = Array.from({ length: 4 }, (_, i) => box(.72, .3, .45, M(0x38a870), .65, .17 + i * .34, -.2, scene, .03));
const WRAP = box(.92, 1.55, .08, M(0x4f8ef0), -.65, .75, .1, scene, .02); const WT = textPlane("wrapper", .7, .2, 0, .05, .06, WRAP, "#fffdf4", "#1d1a1f", 90);
const REQ = Array.from({ length: 2 }, () => sph(.1, M(0xf2a65a), 0, 0, 0, scene, true, 10));
const SAME = board(.8, .42, 300, 160, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "same?  \u2713", w / 2, h / 2 + 4, 56, "#14663a"); }, 0, 2.02, 0, scene, "");
const SW = board(.9, .42, 340, 160, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "\u21A9 go back", w / 2, h / 2 + 4, 52, "#1d1a1f"); }, 0, 2.02, 0, scene, "");
const COIN = grp(0, 0, .7); cyl(.2, .2, .08, M(0xffcf3f), 0, 0, 0, COIN).rotation.x = PI / 2;

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.mistake, E.keep - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const rush = t > E.night && t < E.keep - .1;
  const moved = i => i === 3 ? sm(E.move, E.move + .8, t) : i === 2 ? sm(E.next, E.next + .8, t) : i === 1 ? sm(E.piece - .3, E.piece + .5, t) : sm(E.piece + .3, E.piece + 1.1, t);
  BL.forEach((b, i) => {
    const k = t > E.keep ? moved(i) : 0;
    b.position.set(-.65 + 1.3 * k, .17 + i * .34 + Math.sin(k * PI) * .5, -.2);
    b.material = M(k > .5 ? 0x38a870 : 0xc9a15a); b.rotation.z = 0;
    if (rush) { const f = sm(E.night + .3, E.night + 1.0, t); b.position.x = lerp(-.65, .65 + Math.sin(i * 5) * .35, f); b.position.y = i === 2 ? lerp(.85, .1, sm(E.mistake, E.mistake + .5, t)) : b.position.y; b.rotation.z = Math.sin(i * 7) * .35 * sm(E.mistake, E.mistake + .4, t); b.material = M(0x38a870); }
  });
  NB.forEach(b => b.visible = false);
  NEWL.visible = t > E.night - .2;
  pop(WRAP, t, E.wrap - .1, E.copy - .3); if (t > E.copy - .3) WRAP.visible = false;
  REQ.forEach((r, i) => { r.visible = t > E.copy && t < E.move && (i === 0 || t > E.copy + .5); const p = (t * .9) % 1; r.position.set(lerp(0, i ? .65 : -.65, p), lerp(2.0, 1.6, p), .2); });
  pop(SAME, t, E.compare - .1, E.move - .2); pop(SW, t, E.back - .2, E.next - .2);
  COIN.visible = t > E.mistake && t < E.keep - .2; COIN.position.set(.1 + (t - E.mistake) * .5, Math.max(.2, 1.5 - (t - E.mistake) * 1.2), .7); COIN.rotation.y = t * 8;
  sparks(t, [[E.wrap, V(-.65, 1.0, .4)], [E.compare + .4, V(0, 2.3, .3)], [E.move + .8, V(.65, 1.2, .2)], [E.next + .8, V(.65, .9, .2)], [E.piece + 1.1, V(.65, .5, .2)]]);
}

const KF = [
  { t: 0, p: push([1.0, 2.6, 6.4], [-1.0, 2.4, 5.4], 0, 2.4), l: V(-.2, .9, -.1), f: 40, g: .01 },
  { t: E.night - .3, p: V(0, 2.8, 7.2), l: V(0, .8, 0), f: 41, g: 1.0 },
  { t: E.keep - .3, p: V(-.7, 2.8, 7.0), l: V(0, .8, 0), f: 41, g: 1.0 },
  { t: E.copy - .3, p: V(0, 3.0, 7.4), l: V(0, .9, 0), f: 41, g: 1.0 },
  { t: E.move - .3, p: V(.8, 2.8, 7.0), l: V(.1, .8, 0), f: 41, g: 1.0 },
  { t: E.piece - .6, p: push([0, 2.8, 7.2], [1.2, 3.6, 9.0], E.piece - .6, END), l: V(0, .8, 0), f: 40, g: 1.2 },
];

O(tag("DECADES-OLD CODE"), .1, E.rewrite - .25, TOP);
O(lab("JUST REWRITE IT?", "yel wide"), E.rewrite - .2, E.night - .25, TOP);
O(mx("ONE NIGHT SWITCH", "red wide"), E.night - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.keep - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("KEEP IT RUNNING", "green wide"), E.keep - .1, E.wrap - .25, TOP);
O(mk("1. WRAP IT", "green wide"), E.wrap - .2, E.copy - .25, TOP);
O(mk("2. RUN BOTH", "green wide"), E.copy - .2, E.compare - .25, TOP);
O(mk("3. COMPARE", "green wide"), E.compare - .2, E.move - .25, TOP);
O(mk("4. MOVE ONE PART", "green wide"), E.move - .2, E.back - .25, TOP);
O(mk("A WAY BACK", "green wide"), E.back - .2, E.next - .25, TOP);
O(mk("THEN THE NEXT", "green wide"), E.next - .2, E.piece - .7, TOP);
O(name("ONE PROVEN PIECE", "AT A TIME"), E.piece - .5, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
