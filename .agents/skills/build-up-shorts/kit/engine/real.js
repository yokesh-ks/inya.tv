// Realistic versions of a few hero props: physically based materials, reflections, no outlines.
// engine.py inlines this after core.js when build() is called with real=True.
const { RoomEnvironment } = await import("https://cdn.jsdelivr.net/npm/three@0.184.0/examples/jsm/environments/RoomEnvironment.js/+esm");
const ENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;

// seeded grain, so every render worker draws the same texture
function grainTex(base, amount, streak = 1) {
  const t = ctex(512, 512, g => {
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14000; i++) {
      g.fillStyle = hash(i + 3) > .5 ? `rgba(255,255,255,${amount})` : `rgba(0,0,0,${amount})`;
      g.fillRect(hash(i) * 512, hash(i + 7919) * 512, 2 * streak, 2);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const PBR = (color, roughness, metalness = 0, map = null) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, map, bumpMap: map, bumpScale: .6, envMap: ENV, envMapIntensity: .45 });
const part = (w, h, d, material, x, y, z, parent, r = .008) => mesh(rbox(w, h, d, r), material, x, y, z, parent);
const noOutlines = g => { g.traverse(o => { o.userData.ol = false; }); return g; };

const real = {
  folder({ x = 0, y = 0, z = 0, to = scene } = {}) {
    const g = group(to, x, y, z);
    const card = PBR(0xffffff, .92, 0, grainTex("#b98d55", .07, 3)), paper = PBR(0xffffff, .85, 0, grainTex("#f4f1e8", .025));
    for (const t of [card.map, paper.map]) t.repeat.set(2, 2);
    plate([[-.3, 0], [.3, 0], [.3, .39], [.02, .39], [-.035, .435], [-.3, .435]], .008, card, g, -.035, .012);
    for (let i = 0; i < 4; i++) plate([[-.27, .012], [.27, .012], [.27, .4 - i * .006], [-.27, .4 - i * .006]], .0025, paper, g, -.022 + i * .006, .004).rotation.z = (hash(i) - .5) * .03;
    const cover = group(g, 0, .002, .014); cover.rotation.x = .1;
    plate([[-.305, 0], [.305, 0], [.305, .345], [-.305, .345]], .008, card, cover, 0, .012);
    part(.2, .065, .003, paper, 0, .22, .0075, cover, .001);
    for (const [ly, w] of [[.232, .14], [.21, .1]]) part(w, .006, .001, PBR(0x3a3f4a, .8), 0, ly, .0095, cover, .0004);
    return noOutlines(g);
  },
  server({ x = 0, y = 0, z = 0, to = scene } = {}) {
    const g = group(to, x, y, z);
    const brushed = grainTex("#9a9a9a", .1, 40), shell = PBR(0x454b55, .42, .85, brushed), face = PBR(0x23272e, .5, .7, brushed);
    const black = PBR(0x07080a, .7), rail = PBR(0xc4c9d1, .28, 1);
    part(.55, 1.2, .45, shell, 0, .6, 0, g, .012);
    for (let i = 0; i < 6; i++) {
      const uy = .13 + i * .185;
      part(.49, .16, .02, face, 0, uy, .228, g, .005);
      for (let s = 0; s < 14; s++) part(.011, .1, .004, black, -.19 + s * .019, uy, .24, g, .002); // vents
      for (const [lx, c] of [[.13, 0x46ff7a], [.165, i % 3 ? 0x46ff7a : 0xffb030]])
        mesh(new THREE.SphereGeometry(.008, 10, 8), new THREE.MeshBasicMaterial({ color: c }), lx, uy - .04, .241, g);
      part(.014, .09, .02, rail, .222, uy, .245, g, .005); // handle
    }
    return noOutlines(g);
  },
  padlock({ x = 0, y = 0, z = 0, to = scene } = {}) {
    const g = group(to, x, y, z);
    const brass = PBR(0xd4a84b, .34, 1, grainTex("#c8c8c8", .05, 30)), steel = PBR(0xd9dde3, .16, 1), dark = PBR(0x141414, .6, .5);
    part(.34, .27, .12, brass, 0, .135, 0, g, .035);
    mesh(new THREE.TorusGeometry(.105, .028, 20, 48, PI), steel, 0, .345, 0, g);
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.028, .028, .09, 24), steel, s * .105, .3, 0, g);
    const keyway = mesh(new THREE.CylinderGeometry(.033, .033, .006, 24), steel, 0, .15, .061, g); keyway.rotation.x = PI / 2;
    part(.011, .04, .004, dark, 0, .145, .066, g, .002);
    for (const ry of [.04, .07]) part(.3, .006, .004, PBR(0xa87f30, .4, 1), 0, ry, .061, g, .002);
    return noOutlines(g);
  },
};

// Minimal agent on an existing rig of groups: hips > chest > head, two arms {sh, el, hand}.
// A few smooth shapes only. `accent` is the colour a scene can change. `keep` stays visible.
// Returns the eyes, so a scene can blink them.
function dressRobot({ hips, chest, head, arms, accent, keep }) {
  hips.traverse(o => { if (o.isMesh) o.visible = false; });
  if (keep) keep.traverse(o => { o.visible = true; });
  const shell = new THREE.MeshPhysicalMaterial({ color: 0xe4ebf2, roughness: .34, metalness: .08, clearcoat: 1, clearcoatRoughness: .1, envMap: ENV, envMapIntensity: .55 });
  const glass = PBR(0x05080e, .08, .5);
  glass.envMapIntensity = .8;
  const glow = new THREE.MeshBasicMaterial({ color: 0x8ffaff });
  const HALF = Math.PI / 2;
  const soft = (r, len, m, y, p) => mesh(new THREE.CapsuleGeometry(r, len, 16, 40), m, 0, y, 0, p);
  // body: one smooth egg
  const body = [[0, -.02], [.09, -.005], [.145, .07], [.176, .2], [.186, .34], [.174, .48], [.142, .6], [.095, .675], [.045, .708], [0, .715]];
  const egg = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(body.map(q => new THREE.Vector2(...q))).getPoints(64), 72), shell, 0, 0, 0, hips);
  egg.scale.z = .8;
  // head: a soft oval with a dark face and two eyes
  const collar = mesh(new THREE.TorusGeometry(.062, .007, 16, 64), accent, 0, -.128, 0, head); collar.rotation.x = HALF;
  const skull = mesh(new THREE.SphereGeometry(.162, 64, 48), shell, 0, .012, 0, head); skull.scale.set(1.14, .96, 1);
  const face = mesh(new THREE.SphereGeometry(.1635, 64, 32, HALF - .9, 1.8, 1.12, .86), glass, 0, .012, 0, head); face.scale.set(1.14, .96, 1);
  const eyes = [-1, 1].map(s => {
    const g = group(head, s * .05, .022, .162); g.rotation.y = s * .31;
    mesh(new THREE.CapsuleGeometry(.0135, .016, 8, 20), glow, 0, 0, 0, g).scale.z = .25; return g;
  });
  // arms: two smooth segments and a round hand
  arms.forEach(a => {
    soft(.04, .2, shell, -.15, a.sh);
    soft(.036, .17, shell, -.125, a.el);
    mesh(new THREE.SphereGeometry(.043, 40, 28), accent, 0, -.012, 0, a.hand);
  });
  return { eyes };
}
