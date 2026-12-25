// ================= SAND: bucket, crystal, wafer, light, dust, suits, cut, package =================
flat(80, 80, 0xd5cbe0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdfd6e8, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const BUCKET = grp(); cyl(.48, .38, .6, M(0x4f8ef0), 0, .5, 0, BUCKET); const SAND = sph(.45, M(0xe8c87a), 0, .78, 0, BUCKET, false, 16); SAND.scale.y = .4;
const GRAINS = Array.from({ length: 22 }, () => sph(.05, M(0xe8c87a), 0, 0, 0, scene, false, 6));
const CRYSTAL = grp(); const rod = cyl(.3, .3, 1.1, M(0x9aa6c4), 0, 1.0, 0, CRYSTAL); const tip = mesh(new THREE.ConeGeometry(.3, .35, 20), M(0x9aa6c4), 0, .28, 0, CRYSTAL); tip.rotation.x = PI;
const WAF = grp(0, 1.0, .1); const disc = cyl(.8, .8, .05, M(0xc3cbe0), 0, 0, 0, WAF); WAF.rotation.x = 1.15;
const CHIPS = []; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i) + Math.abs(j) < 4) CHIPS.push(box(.2, .02, .2, M(0x5a4a9c), i * .25, .045, j * .25, WAF, 0, false));
const BEAM = new THREE.Mesh(new THREE.ConeGeometry(.75, 1.1, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xb46bff, transparent: true, opacity: .32, depthWrite: false, side: THREE.DoubleSide })); BEAM.position.set(0, 1.75, .1); scene.add(BEAM);
const DUST = sph(.09, BASIC(0x3b2b23), 0, 0, 0, scene, false, 8);
const SUIT = [-.92, .92].map(x => { const g = grp(x, 0, .5); cyl(.13, .17, .48, M(0xffffff), 0, .3, 0, g); sph(.19, M(0xffffff), 0, .73, 0, g); box(.2, .09, .06, BASIC(0x4f8ef0), 0, .74, .17, g, 0, false); return g; });
const PKG = grp(0, 0, .3); box(1.3, .16, .9, M(0x38a870), 0, .7, 0, PKG, .03); box(.55, .2, .55, M(0x2b2733), 0, .86, 0, PKG, .03); [-.47, .47].forEach(x => [0, 1, 2].forEach(k => box(.25, .07, .5, M(0xf2a65a), x, .82 + k * .09, 0, PKG, .01))); textPlane("AI", .3, .2, 0, 1.0, .29, PKG, "#2b2733", "#ffffff", 120);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = bump(t, E.dust, E.factory - .2, .3) * .55;
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  pop(BUCKET, t, 0, E.melt - .2);
  GRAINS.forEach((g, i) => { const u = (t * .7 + i * .137) % 1; g.visible = t > E.pure && t < E.melt - .2; g.position.set(Math.sin(i * 9) * .4, .9 + u * 1.0, Math.cos(i * 7) * .3); g.scale.setScalar(1 - u * .7); });
  CRYSTAL.visible = t > E.melt - .1 && t < E.slice + .3; CRYSTAL.scale.set(1, Math.max(.05, eOut(seg(t, E.melt, E.crystal + .6))), 1); CRYSTAL.rotation.y = t;
  pop(WAF, t, E.slice + .2, E.stack - .2);
  CHIPS.forEach((c, i) => { c.visible = t > E.print + i * .08; const bad = i === 10 && t > E.ruin && t < E.factory; c.material = bad ? M(0xd83b46) : (t > E.good && i % 6 !== 3 ? M(0x38a870) : M(0x5a4a9c)); });
  BEAM.visible = t > E.print && t < E.dust;
  const fall = eOut(seg(t, E.dust, E.ruin)); DUST.visible = t > E.dust && t < E.factory; DUST.position.set(lerp(.7, 0, fall), lerp(2.4, 1.08, fall), .15);
  SUIT.forEach((s, i) => pop(s, t, E.factory - .15 + i * .15, E.stack - .2));
  pop(PKG, t, E.stack - .1); PKG.rotation.y = t > E.final ? (t - E.final) * .8 : -.25;
  sparks(t, [[E.pure, V(0, 1.2, .3)], [E.slice + .3, V(0, 1.1, .4)], [E.ruin, V(0, 1.1, .4)], [E.good, V(0, 1.1, .5)], [E.final, V(0, 1.2, .6)]]);
}

const KF = [
  { t: 0, p: push([1.4, 2.8, 6.0], [-.6, 2.2, 4.6], 0, 2.4), l: V(0, .4, 0), f: 39, g: .01 },
  { t: E.melt - .3, p: V(.6, 2.4, 6.4), l: V(0, .5, 0), f: 40, g: 1.0 },
  { t: E.print - .3, p: V(-.8, 3.0, 6.2), l: V(0, .6, 0), f: 40, g: 1.0 },
  { t: E.factory - .3, p: V(0, 3.2, 7.2), l: V(0, .5, 0), f: 40, g: 1.0 },
  { t: E.stack - .3, p: V(.8, 3.0, 5.8), l: V(0, .4, .2), f: 39, g: 1.0 },
  { t: E.final - .3, p: push([.4, 3.0, 6.0], [1.2, 3.8, 8.0], E.final - .3, END), l: V(0, .4, .2), f: 40, g: 1.2 },
];

O(tag("A BUCKET OF SAND"), .1, E.pure - .15, TOP);
O(lab("1. PURIFY IT", "yel wide"), E.pure, E.melt - .15, TOP);
O(lab("2. GROW A CRYSTAL", "cyan wide"), E.melt, E.slice - .15, TOP);
O(lab("3. SLICE WAFERS", "yel wide"), E.slice, E.print - .15, TOP);
O(lab("4. PRINT WITH LIGHT", "cyan wide"), E.print, E.dust - .15, TOP);
O(stamp("BIG MISTAKE"), E.dust + .5, E.factory - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("CLEAN ROOM ONLY", "green wide"), E.factory - .1, E.test - .2, TOP);
O(mk("5. TEST AND CUT", "green wide"), E.test - .1, E.stack - .2, TOP);
O(mk("6. PACKAGE IT", "green wide"), E.stack - .1, E.final - .2, TOP);
O(name("THAT IS AN", "AI CHIP"), E.final - .15, END + 1, TOP);
const FLASHES = [[E.ruin, .4]];
