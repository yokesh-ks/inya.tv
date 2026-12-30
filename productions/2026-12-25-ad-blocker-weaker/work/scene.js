// ================= AD BLOCKER: a browser window, a guard add-on, flying requests, a rule list =================
flat(80, 80, 0xd0d4e4, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xdbdeeb, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const WIN = board(1.0, .9, 380, 340, (g, w, h) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#2e3a5c"; g.fillRect(12, 12, w - 24, 55); word(g, "browser", w / 2, 40, 34, "#fff"); [110, 160, 210, 260].forEach(y => { g.fillStyle = "#c9c4bb"; g.fillRect(40, y, w - 80, 18); }); }, .65, 1.0, -.4, scene, "");
const GUARD = grp(-.55, 0, .3); box(.46, .5, .34, M(0x38a870), 0, .42, 0, GUARD, .08); sph(.15, M(0x38a870), 0, .8, 0, GUARD); textPlane("blocker", .42, .15, 0, .45, .19, GUARD, "#fffdf4", "#1d1a1f", 90);
const REQ = Array.from({ length: 4 }, (_, i) => box(.16, .16, .16, M(i % 2 ? 0xe5484d : 0x4f8ef0), 0, 0, 0, scene, .02));
const LIST = board(.8, .6, 300, 225, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "rule list", w / 2, 48, 40, "#1d1a1f"); [100, 138, 176].forEach(y => { g.fillStyle = "#1d1a1f"; g.fillRect(50, y, w - 100, 14); }); }, 0, 1.9, 0, scene, "");
const LITE = board(.9, .4, 340, 150, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "Lite version", w / 2, h / 2 + 4, 52, "#fff"); }, -.25, 1.75, .2, scene, "");
const OTHER = board(.95, .4, 360, 150, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "other browser", w / 2, h / 2 + 4, 48, "#fff"); }, -.25, 1.75, .2, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.gone - .3, E.lighter - .2, .3) * .5);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const browserBlocks = t > E.hands + .8;
  const full = t < E.full || t > E.other;
  GUARD.visible = !(t > E.full + .4 && t < E.lighter - .1);
  GUARD.scale.setScalar(t > E.lighter - .1 && t < E.other ? .75 : 1); GUARD.position.x = -.55;
  REQ.forEach((r, i) => {
    const p = (t * .8 + i / 4) % 1, bad = i % 2 === 1, stopAt = browserBlocks ? .72 : .4;
    const blocking = GUARD.visible;
    const q = bad && blocking ? Math.min(p, stopAt) : p;
    r.position.set(lerp(-1.3, .65, q), .7 + Math.sin(q * PI) * .35 - (bad && blocking && p > stopAt ? (p - stopAt) * 1.2 : 0), .45 - q * .5);
    r.visible = true;
  });
  pop(LIST, t, E.hands - .1, E.full - .2); LIST.rotation.z = t > E.limits && t < E.full ? Math.sin(t * 14) * .08 : 0;
  pop(LITE, t, E.lighter - .1, E.other - .2); pop(OTHER, t, E.other - .1, E.check - .2);
  sparks(t, [[E.chrome, V(.65, 1.0, -.1)], [E.hands + .8, V(.35, .9, .2)], [E.lighter, V(-.55, .9, .6)], [E.check, V(0, 1.0, .6)]]);
}

const ZOOM = .9;
const KF = [
  { t: 0, p: push([.9, 2.4, 6.0], [-.9, 2.2, 5.0], 0, 2.4), l: V(0, .6, 0), f: 40, g: .01 },
  { t: E.chrome - .3, p: V(.8, 2.6, 6.8), l: V(.1, .7, 0), f: 41, g: 1.0 },
  { t: E.hands - .3, p: V(0, 2.8, 7.2), l: V(0, .8, 0), f: 41, g: 1.0 },
  { t: E.full - .3, p: V(-.8, 2.6, 6.8), l: V(0, .6, 0), f: 41, g: 1.0 },
  { t: E.lighter - .3, p: V(.6, 2.6, 6.8), l: V(0, .7, 0), f: 41, g: 1.0 },
  { t: E.check - .4, p: push([0, 2.8, 7.0], [1.2, 3.4, 8.8], E.check - .4, END), l: V(0, .6, 0), f: 40, g: 1.2 },
];

O(tag("IT CHECKED EVERY REQUEST"), .1, E.chrome - .25, TOP);
O(lab("CHROME CHANGED RULES", "yel wide"), E.chrome - .2, E.hands - .25, TOP);
O(mk("THE BROWSER BLOCKS", "green wide"), E.hands - .2, E.safer - .25, TOP);
O(lab("SAFER AND FASTER?", "cyan wide"), E.safer - .2, E.limits - .25, TOP);
O(mx("LIMITS ON THE LIST", "red wide"), E.limits - .2, E.full - .25, TOP);
O(mx("FULL UBLOCK: GONE", "red wide"), E.full - .2, E.gone - .5, TOP);
O(lab("NO BLOCKING NOW?", "yel wide"), E.gone - .4, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.lighter - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("A LIGHTER VERSION", "green wide"), E.lighter - .1, E.other - .2, TOP);
O(mk("OR SWITCH BROWSER", "green wide"), E.other - .1, E.check - .4, TOP);
O(name("CHECK WHAT", "YOU RUN TODAY"), E.check - .3, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
