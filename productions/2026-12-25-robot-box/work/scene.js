// ================= ROBOT: two arms, a box, a camera, sensors, a model, a person, a stop button =================
flat(80, 80, 0xd9d0c4, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe3dbd0, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const BOT = grp(0, 0, -.3); box(.55, .8, .4, M(0x55607e), 0, .75, 0, BOT, .08); box(.5, .38, .4, M(0x8d86b8), 0, 1.38, 0, BOT, .09); box(.7, .25, .55, M(0x3b3848), 0, .16, 0, BOT, .05);
const EYES = [-.12, .12].map(x => sph(.06, BASIC(0x6ff0c0), x, 1.4, .22, BOT, false, 10));
const arm = s => { const g = grp(s * .58, .9, -.3); box(.14, .14, .75, M(0xf2a65a), 0, 0, .34, g, .03); box(.12, .34, .22, M(0x55607e), 0, 0, .75, g, .02); const pad = box(.04, .26, .18, BASIC(0xd83b46), -s * .08, 0, .75, g, 0, false); return { g, pad, s }; };
const ARMS = [arm(-1), arm(1)];
const BOX = grp(0, .9, .45); box(.7, .5, .45, M(0xc98a50), 0, 0, 0, BOX, .02); box(.72, .06, .47, M(0xf5e1b5), 0, .1, 0, BOX, 0, false);
box(1.3, .1, .8, M(0x8a8f9e), 0, .55, .45, scene, .02); [-.55, .55].forEach(x => cyl(.06, .06, .55, M(0x55607e), x, .27, .45));
const BEAM = grp(); const beam = new THREE.Mesh(new THREE.ConeGeometry(.45, .85, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x6ff0c0, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(0, 1.55, .2); beam.rotation.x = -.45; BEAM.add(beam);
const TOUCH = board(.8, .36, 300, 135, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "touch: soft", w / 2, h / 2 + 4, 46, "#c92a2a"); }, -.45, 2.0, .4, scene, "");
const MODEL = board(.85, .42, 320, 160, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "grip here", w / 2, h / 2 + 4, 56, "#ffcf3f"); }, .15, 2.15, .2, scene, "");
const SIM = board(.95, .5, 360, 190, (g, w, h, n) => { card(g, w, h, "#38a870"); word(g, "try #" + n, w / 2, h / 2 + 4, 62, "#fff"); }, .1, 2.15, .3, scene, "1");
const P = person(0x4f8ef0, scene); const PG = P.group || P.head.parent;
const STOP = grp(-.78, 0, 1.0); cyl(.12, .12, .5, M(0xffcf3f), 0, .25, 0, STOP); const KNOB = cyl(.19, .19, .13, M(0xd83b46), 0, .57, 0, STOP); textPlane("STOP", .4, .15, 0, .85, .05, STOP, "#d83b46", "#ffffff", 90);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.crush, E.eyes - .2, .3) * .5, bump(t, E.mistake, E.slows - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const squeeze = sm(E.grabs, E.crush + .2, t) - sm(E.eyes - .3, E.eyes + .1, t);
  const good = sm(E.model + .6, E.model + 1.3, t);
  const cycle = t > E.practises && t < E.mistake ? Math.abs(Math.sin((t - E.practises) * 3.2)) : 0;
  const stopped = t > E.stop;
  const lift = stopped ? .25 : Math.max(good * .25 * (1 - sm(E.slips - .2, E.slips, t)), cycle * .35, sm(E.safety - .5, E.safety + .2, t) * .25);
  ARMS.forEach(a => { const closed = Math.max(squeeze * 1.0, good * .72, cycle > .05 ? .72 : 0); a.g.position.x = a.s * lerp(.62, .43, closed); a.g.position.y = .9 + lift; a.pad.scale.setScalar(t > E.touch && t < E.model ? 1.2 + Math.sin(t * 8) * .2 : 1); });
  BOX.scale.set(1 - .35 * squeeze, 1 + .12 * squeeze, 1); BOX.position.y = .9 + lift;
  const slip = sm(E.slips, E.slips + .5, t) * (1 - sm(E.practises - .2, E.practises + .1, t)); BOX.rotation.z = slip * .55; BOX.position.x = slip * .2; BOX.position.y -= slip * .1;
  BEAM.visible = t > E.eyes && t < E.touch; EYES.forEach(e => e.scale.setScalar(t > E.eyes && t < E.touch ? 1.6 : 1));
  pop(TOUCH, t, E.touch - .15, E.model - .2); pop(MODEL, t, E.model - .15, E.slips - .2);
  pop(SIM, t, E.practises - .15, E.enough - .2); SIM.set(String(1 + Math.round(4999 * sm(E.practises, E.enough - .5, t))));
  PG.visible = t > E.person - .2; const walk = sm(E.person - .2, E.person + .9, t); PG.position.set(lerp(2.2, 1.05, walk), 0, .65); PG.rotation.y = -.5;
  pop(STOP, t, E.slows - .2); KNOB.position.y = t > E.stop ? .53 : .57;
  sparks(t, [[E.crush, V(0, 1.0, .8)], [E.eyes, V(0, 1.4, .3)], [E.model + 1.3, V(0, 1.2, .8)], [E.stop, V(-.78, .7, 1.1)], [E.safety, V(0, 1.6, .6)]]);
}

const KF = [
  { t: 0, p: push([1.8, 2.8, 7.0], [-.8, 2.0, 5.2], 0, 2.6), l: V(0, 1.0, .2), f: 39, g: .01 },
  { t: E.eyes - .3, p: V(.8, 2.6, 6.2), l: V(0, 1.2, .2), f: 39, g: 1.0 },
  { t: E.touch - .3, p: V(-1.6, 2.2, 5.8), l: V(0, 1.1, .4), f: 39, g: 1.0 },
  { t: E.model - .3, p: V(.2, 2.8, 6.6), l: V(0, 1.3, .2), f: 40, g: 1.0 },
  { t: E.practises - .4, p: V(1.4, 2.8, 6.6), l: V(0, 1.3, .2), f: 40, g: 1.0 },
  { t: E.mistake - .8, p: V(.2, 2.8, 7.4), l: V(.3, 1.0, .4), f: 41, g: 1.2 },
  { t: E.safety - .8, p: push([0, 2.8, 7.2], [-1.0, 3.6, 9.4], E.safety - .8, END), l: V(.1, 1.0, .3), f: 40, g: 1.2 },
];

O(tag("TWO ARMS ON A ROBOT"), .1, E.grabs - .15, TOP);
O(mx("IT CRUSHES THE BOX", "red wide"), E.crush - .1, E.eyes - .2, TOP);
O(lab("1. EYES", "yel wide"), E.eyes - .1, E.touch - .2, TOP);
O(lab("2. TOUCH", "cyan wide"), E.touch - .1, E.model - .2, TOP);
O(lab("3. A MODEL", "yel wide"), E.model - .1, E.slips - .2, TOP);
O(mx("BOXES SLIP", "red wide"), E.slips - .1, E.practises - .25, TOP);
O(mk("4. PRACTICE", "green wide"), E.practises - .15, E.enough - .2, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.slows - .25, FX(540, 370), { slam: 1, rot: -6 });
O(mk("5. SAFETY STOP", "green wide"), E.slows - .15, E.safety - .9, TOP);
O(name("THAT IS HOW A ROBOT", "PICKS UP A BOX"), E.safety - .8, END + 1, TOP);
const FLASHES = [[E.crush, .4], [E.mistake, .35]];
