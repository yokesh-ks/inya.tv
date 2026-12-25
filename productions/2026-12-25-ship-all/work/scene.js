// ================= ROLLOUT: a row of servers, a change spreading, one empty setting =================
flat(80, 80, 0xc2cbdc, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xccd4e4, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const SPOTS = [[0, .5], [-.8, -.2], [.8, -.2], [-.4, -1.1], [.4, -1.1], [0, -2.0]];
const SRV = SPOTS.map(([x, z]) => { const g = grp(x, 0, z); box(.5, .8, .4, M(0x55607e), 0, .4, 0, g, .04); box(.36, .05, .03, M(0x2b2733), 0, .3, .21, g, 0, false); const ok = sph(.07, BASIC(0x3ddc84), 0, .66, .22, g, false, 10); const bad = sph(.085, BASIC(0xff4d4f), 0, .66, .225, g, false, 10); const chg = box(.2, .24, .03, M(0xffcf3f), 0, .98, .1, g, .01); return { g, ok, bad, chg }; });
const BTN = board(.95, .45, 360, 170, (g, w, h) => { card(g, w, h, "#4f8ef0"); word(g, "SHIP ALL", w / 2, h / 2 + 4, 66, "#fff"); }, 0, 1.85, .7, scene, "");
const EMPTY = board(1.3, .6, 480, 220, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "pending_delete = \"\"", w / 2, 75, 44, "#1d1a1f"); word(g, "read as: ALL", w / 2, 155, 52, "#c92a2a"); }, 0, 2.0, .3, scene, "");
const CHECK = board(1.25, .5, 460, 185, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "empty? STOP", w / 2, h / 2 + 4, 62, "#fff"); }, 0, 1.95, .5, scene, "");
const BACK = board(1.0, .45, 380, 170, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "\u21BA ROLL BACK", w / 2, h / 2 + 4, 54, "#1d1a1f"); }, .2, 1.55, .9, scene, "");
const LAP = grp(-.75, 0, 1.5); box(.55, .05, .36, M(0x8b90a0), 0, .5, 0, LAP, .01); cyl(.04, .04, .48, M(0x55607e), 0, .25, 0, LAP); box(.55, .36, .03, M(0x2b2733), 0, .71, -.18, LAP, .01); textPlane("\u2713 works", .45, .14, 0, .72, -.15, LAP, "#38a870", "#ffffff", 80);
const DEV = grp(-1.35, 0, 1.35); DEV.rotation.y = .7; const dev = person(0x4f8ef0, DEV, 0x6a3f2a);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.empty, E.check - .3, .4) * .6, bump(t, E.mistake, E.widen - .3, .4) * .4);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  SRV.forEach((s, i) => {
    const all = t > E.click + i * .09 && t < E.check - .2;
    const one = t > E.one && i === 0 && t < E.back;
    const wide = t > E.widen && (i === 0 ? t > E.widen : i < 3 ? t > E.few + i * .1 : t > E.all + i * .08);
    s.chg.visible = all || one || wide;
    const bad = (t > E.dark + i * .1 && t < E.check - .2) || (i === 0 && t > E.errors && t < E.back + .2) || (i === 0 && t > E.breakone);
    s.bad.visible = bad; s.ok.visible = !bad;
    s.g.rotation.z = (t > E.dark + i * .1 && t < E.check - .2) ? (i % 2 ? .12 : -.12) * sm(E.dark + i * .1, E.dark + i * .1 + .4, t) : 0;
    s.chg.position.y = .98 + Math.sin(t * 4 + i) * .03;
  });
  pop(BTN, t, E.ship - .2, E.empty - .2); BTN.scale.setScalar(1 - .2 * bump(t, E.click - .1, E.click + .35, .15));
  pop(EMPTY, t, E.value - .2, E.blocks - .2); pop(CHECK, t, E.check - .15, E.one - .2); pop(BACK, t, E.back - .15, E.laptop - .2);
  pop(LAP, t, .1, E.february - .2); if (t > E.laptop - .3) pop(LAP, t, E.laptop - .2, E.widen - .2);
  DEV.visible = LAP.visible; dev.face(t > E.mistake ? "sad" : "smile"); dev.arms[1].rotation.x = -1.3 + Math.sin(t * 9) * .1;
  sparks(t, [[E.click, V(0, 1.85, .8)], [E.dark, V(0, 1, .6)], [E.errors, V(0, 1, .6)], [E.back + .2, V(0, 1, .6)], [E.all + .5, V(0, 1.2, -1)]]);
}

const KF = [
  { t: 0, p: push([2.4, 3.6, 8.4], [-1.0, 2.2, 5.8], 0, 2.6), l: V(-.2, .8, 0), f: 39, g: .01 },
  { t: E.ship - .3, p: V(.6, 3.4, 7.2), l: V(0, .8, -.3), f: 40, g: 1.0 },
  { t: E.value - .3, p: V(-.6, 2.8, 6.4), l: V(0, 1.2, -.3), f: 39, g: 1.0 },
  { t: E.blocks - .3, p: orbit([.3, 4.0, 7.6], E.blocks, 1.3), l: V(0, .5, -.6), f: 41, g: 1.0 },
  { t: E.check - .3, p: V(0, 2.8, 6.4), l: V(0, 1.2, -.2), f: 39, g: 1.0 },
  { t: E.one - .3, p: V(.8, 2.4, 5.6), l: V(0, .8, 0), f: 39, g: 1.0 },
  { t: E.laptop - .3, p: V(-.4, 2.6, 6.6), l: V(-.4, .7, .8), f: 40, g: 1.0 },
  { t: E.widen - .3, p: V(0, 4.2, 7.8), l: V(0, .4, -.6), f: 41, g: 1.3 },
  { t: E.breakone - .5, p: push([.4, 3.4, 7.2], [1.0, 4.6, 9.6], E.breakone - .5, END), l: V(0, .6, -.5), f: 41, g: 1.2 },
];

O(tag("WORKS ON MY LAPTOP"), .1, E.ship - .2, TOP);
O(lab("SHIP IT EVERYWHERE", "yel wide"), E.ship, E.empty - .2, TOP);
O(mx("ONE EMPTY SETTING", "red wide"), E.empty, E.february - .15, TOP);
O(tag("CLOUDFLARE, FEB 2026"), E.february, E.cleanup - .15, TOP);
O(stamp("DELETE EVERYTHING"), E.delete, E.blocks - .25, FX(540, 370), { slam: 1, rot: -5 });
O(mx("~1,100 ADDRESS BLOCKS", "red wide"), E.blocks - .2, E.hours - .2, TOP);
O(lab("ABOUT 6 HOURS TO FIX", "cyan wide"), E.hours - .15, E.check - .2, TOP);
O(mk("CHECK THE INPUT", "green"), E.check, E.one - .2, TOP);
O(mk("ONE SERVER FIRST", "green"), E.one - .1, E.errors - .15, TOP);
O(mk("ROLL BACK FAST", "green"), E.errors, E.laptop - .2, TOP);
O(lab("LAPTOP TEST ENOUGH?", "cyan wide"), E.laptop, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.widen - .2, FX(540, 370), { slam: 1, rot: 6 });
O(mk("WIDEN SLOWLY", "green wide"), E.widen, E.breakone - .5, TOP);
O(name("BREAK ONE,", "NOT ALL"), E.breakone - .4, END + 1, TOP);
const FLASHES = [[E.empty, .35], [E.delete, .45], [E.mistake, .3]];
