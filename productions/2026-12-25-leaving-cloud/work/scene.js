// ================= LEAVING CLOUD: a cloud, your own rack, two tracks, work blocks =================
flat(80, 80, 0xcfd6dd, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdae0e6, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const CL = grp(-.75, 1.75, -.5); [[0, 0, .45], [.45, -.08, .32], [-.43, -.1, .3]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, CL)); textPlane("CLOUD", .7, .2, 0, -.05, .47, CL, "#2e3a5c", "#ffffff", 100);
const OWN = grp(.78, 0, -.4); box(.75, 1.3, .5, M(0x55607e), 0, .66, 0, OWN, .05); [0, 1, 2, 3].forEach(k => { box(.55, .06, .03, M(0x2b2733), 0, .3 + k * .24, .26, OWN, 0, false); sph(.03, BASIC(0x3ddc84), .22, .4 + k * .24, .26, OWN, false, 6); }); textPlane("YOUR OWN", .7, .18, 0, 1.45, .1, OWN, "#38a870", "#ffffff", 90);
const BL = Array.from({ length: 6 }, (_, i) => box(.24, .24, .24, M(i < 4 ? 0x4f8ef0 : 0xf2a65a), 0, 0, 0, scene, .03));
const BILL = board(.9, .5, 340, 190, (g, w, h, n) => { card(g, w, h, "#fffdf4"); word(g, "bill", w / 2, 48, 40, "#1d1a1f"); word(g, "$" + n + "k", w / 2, 128, 76, "#c92a2a"); }, .55, 1.75, 0, scene, "2");
const STEADY = textPlane("steady", .65, .18, .78, .1, .35, scene, "#38a870", "#ffffff", 100);
const SPIKE = textPlane("spikes", .65, .18, -.75, .42, .3, scene, "#f2a65a", "#1d1a1f", 100);
const COSTS = board(1.1, .62, 420, 235, (g, w, h) => { card(g, w, h, "#fffdf4"); ["\u26A1 power", "\uD83C\uDFE2 space", "\uD83D\uDC77 people"].forEach((s, i) => word(g, s, w / 2, 50 + i * 68, 50, "#1d1a1f")); }, .05, 2.3, .1, scene, "");
const BACK = board(.9, .4, 340, 150, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "\u21A9 way back", w / 2, h / 2 + 4, 52, "#1d1a1f"); }, -.05, 1.0, .9, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.growing, E.buy - .2, .4) * .35, bump(t, E.mistake, E.both - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  CL.position.y = 1.75 + Math.sin(t * 1.4) * .04;
  pop(OWN, t, E.buy - .2); OWN.position.x = .78 + (t > E.breaks && t < E.both - .2 ? Math.sin(t * 40) * .06 : 0); OWN.rotation.z = t > E.breaks && t < E.both - .2 ? -.15 * sm(E.breaks, E.breaks + .4, t) : 0;
  BL.forEach((b, i) => {
    const up = V(-1.0 + (i % 3) * .26, 1.05 - Math.floor(i / 3) * .28, -.1), own = V(.55 + (i % 3) * .24, .3 + Math.floor(i / 3) * .3, .05);
    const rush = sm(E.weekend, E.weekend + .6, t) * (1 - sm(E.both - .2, E.both + .3, t));
    const move = i < 4 ? sm(E.steady + i * .35, E.steady + .7 + i * .35, t) : 0;
    const k = Math.max(rush, move); b.visible = t > i * .08; b.position.lerpVectors(up, own, k); b.position.y += Math.sin(k * PI) * .5;
    if (t > E.breaks && t < E.both - .2) b.position.y -= .25 * sm(E.breaks, E.breaks + .4, t);
    b.scale.setScalar(i >= 4 && t > E.spikes && t < E.compare ? 1 + Math.abs(Math.sin(t * 6)) * .5 : 1);
  });
  pop(BILL, t, E.growing - .5, E.both - .2); BILL.set(String(Math.round(2 + 38 * sm(E.growing - .3, E.buy, t))));
  STEADY.visible = t > E.steady && t < E.count; SPIKE.visible = t > E.spikes && t < E.count;
  pop(COSTS, t, E.count - .1, E.small - .2); pop(BACK, t, E.back - .2);
  sparks(t, [[E.breaks, V(.78, .9, .2)], [E.both, V(0, 1.4, .4)], [E.compare, V(0, 1.0, .5)], [E.back, V(0, 1.0, 1.1)]]);
}

const KF = [
  { t: 0, p: push([1.2, 2.8, 6.4], [-.8, 2.4, 5.2], 0, 2.4), l: V(-.2, 1.1, -.2), f: 40, g: .01 },
  { t: E.buy - .3, p: V(0, 2.8, 7.6), l: V(0, 1.1, -.1), f: 41, g: 1.2 },
  { t: E.weekend - .4, p: V(.8, 2.8, 6.8), l: V(.1, 1.0, -.1), f: 41, g: 1.0 },
  { t: E.steady - .3, p: V(-.6, 3.0, 7.2), l: V(0, .9, -.1), f: 41, g: 1.0 },
  { t: E.count - .3, p: V(0, 2.8, 7.4), l: V(0, 1.3, 0), f: 41, g: 1.0 },
  { t: E.back - 1.0, p: push([0, 3.0, 7.4], [1.2, 3.8, 9.0], E.back - 1.0, END), l: V(0, 1.0, .1), f: 40, g: 1.2 },
];

O(tag("ALL IN THE CLOUD"), .1, E.growing - .55, TOP);
O(mx("THE BILL GROWS", "red wide"), E.growing - .5, E.buy - .2, TOP);
O(lab("BUY SERVERS AGAIN?", "yel wide"), E.buy - .1, E.weekend - .25, TOP);
O(mx("MOVE IN A WEEKEND", "red wide"), E.weekend - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.both - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("RUN BOTH", "green wide"), E.both - .1, E.steady - .2, TOP);
O(mk("STEADY WORK MOVES", "green wide"), E.steady - .1, E.spikes - .2, TOP);
O(mk("SPIKES STAY", "green wide"), E.spikes - .1, E.compare - .2, TOP);
O(mk("ONE PIECE AT A TIME", "green"), E.compare - .1, E.count - .2, TOP);
O(lab("COUNT EVERYTHING", "cyan wide"), E.count - .1, E.small - .2, TOP);
O(lab("SMALL TEAM? STAY", "yel wide"), E.small - .1, E.back - 1.1, TOP);
O(name("MEASURE, MOVE SLOW,", "KEEP A WAY BACK"), E.back - 1.0, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
