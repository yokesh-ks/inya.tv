// ================= WHOLE GITHUB: a helper robot, repo boxes, a poisoned issue note, a shrinking key =================
flat(80, 80, 0xd4cde0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xded8e8, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const BOT = grp(0, 0, .8); box(.48, .42, .36, M(0x4f8ef0), 0, .52, 0, BOT, .09); cyl(.09, .14, .28, M(0x55607e), 0, .16, 0, BOT); const EYES = [-.1, .1].map(x => sph(.045, BASIC(0x6ff0c0), x, .56, .2, BOT, false, 8));
const REPOS = ["public", "private", "website"].map((n, i) => { const g = grp((i - 1) * .78, 0, -.6); const b = box(.6, .6, .4, M(i === 1 ? 0xe59a3c : 0x8d86b8), 0, .31, 0, g, .05); textPlane(n, .58, .18, 0, .78, .1, g, "#fffdf4", "#1d1a1f", 90); return { g, b, i }; });
const NOTE = board(.9, .6, 340, 225, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "issue #1", w / 2, 55, 44, "#1d1a1f"); word(g, "send private", w / 2, 125, 40, "#c92a2a"); word(g, "code here", w / 2, 175, 40, "#c92a2a"); }, -.75, 1.75, 0, scene, "");
const beam = to => { const m = box(.04, .04, 1, BASIC(0x38a870), 0, 0, 0, scene, 0, false); const a = V(0, .75, .8); m.position.copy(a).add(to).multiplyScalar(.5); m.lookAt(to); m.scale.z = a.distanceTo(to); return m; };
const BEAMS = REPOS.map(r => beam(V(r.g.position.x, .5, -.35)));
const KEY = grp(); cyl(.16, .16, .08, M(0xffcf3f), 0, 0, 0, KEY).rotation.x = PI / 2; box(.34, .09, .07, M(0xffcf3f), .26, 0, 0, KEY, .005); box(.07, .13, .07, M(0xffcf3f), .39, -.09, 0, KEY, 0);
const READ = textPlane("read only", .72, .2, .75, 1.35, .3, scene, "#38a870", "#ffffff", 100);
const EXP = textPlane("\u23F1 7 days", .72, .2, .75, 1.62, .3, scene, "#ffcf3f", "#1d1a1f", 100);
const ASK = board(.95, .5, 360, 190, (g, w, h) => { card(g, w, h, "#2e3a5c"); word(g, "write?", w / 2, 65, 50, "#fff"); word(g, "\u2713 you decide", w / 2, 135, 46, "#6ff0c0"); }, -.35, 1.85, .1, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.private, E.shrink - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  BOT.position.y = Math.abs(Math.sin(t * 2.5)) * .03;
  const hacked = t > E.issue + .6 && t < E.shrink - .1;
  EYES.forEach(e => e.material.color.setHex(hacked ? 0xff4d4f : 0x6ff0c0));
  pop(NOTE, t, E.issue - .2, E.shrink - .2); if (t > E.little - .2 && t < E.small - .3) { NOTE.visible = true; NOTE.scale.setScalar(1); }
  const one = t > E.one;
  BEAMS.forEach((b, i) => { b.visible = t > E.token && (!one || i === 2) && !(t > E.shrink && t < E.one); b.material.color.setHex(hacked ? 0xd83b46 : 0x38a870); });
  REPOS.forEach(r => { r.b.material = M(one && r.i !== 2 ? 0x8a8f9e : r.i === 1 ? 0xe59a3c : 0x8d86b8); r.g.position.y = hacked && r.i === 1 && t > E.private ? .08 + Math.sin(t * 8) * .04 : 0; });
  KEY.visible = t > E.token && t < E.ask; const ks = t > E.shrink ? lerp(1.3, .6, sm(E.shrink, E.shrink + .8, t)) : 1.3; KEY.scale.setScalar(ks); KEY.position.set(-.15, 1.5 + Math.sin(t * 2.6) * .04, .8);
  READ.visible = t > E.read && t < E.small - .3; EXP.visible = t > E.expire && t < E.small - .3; pop(ASK, t, E.ask - .1, E.little - .3);
  sparks(t, [[E.private, V(0, .6, -.2)], [E.shrink + .8, V(0, 1.2, .9)], [E.one, V(.78, .6, -.2)], [E.little, V(0, 1.0, .9)], [E.small, V(0, 1.0, .9)]]);
}

const KF = [
  { t: 0, p: push([1.2, 2.8, 6.4], [-.9, 2.4, 5.4], 0, 2.4), l: V(0, .8, .1), f: 40, g: .01 },
  { t: E.issue - .3, p: V(-.8, 2.8, 7.0), l: V(0, .9, 0), f: 41, g: 1.0 },
  { t: E.private - .3, p: V(.3, 2.8, 7.0), l: V(0, .8, 0), f: 41, g: 1.0 },
  { t: E.shrink - .3, p: V(0, 2.8, 6.6), l: V(0, .9, .2), f: 40, g: 1.0 },
  { t: E.one - .3, p: V(.8, 2.8, 7.0), l: V(.1, .8, 0), f: 41, g: 1.0 },
  { t: E.little - .4, p: V(-.6, 2.8, 7.0), l: V(0, .9, 0), f: 41, g: 1.0 },
  { t: E.small - .4, p: push([0, 2.8, 7.0], [1.2, 3.6, 8.8], E.small - .4, END), l: V(0, .7, 0), f: 40, g: 1.2 },
];

O(tag("ONE TOKEN, EVERYTHING"), .1, E.issue - .25, TOP);
O(mx("HIDDEN ORDERS", "red wide"), E.issue - .2, E.private - .25, TOP);
O(mx("PRIVATE CODE LEAKS", "red wide"), E.private - .2, E.mistake - .2, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.shrink - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("SHRINK THE TOKEN", "green wide"), E.shrink - .1, E.one - .25, TOP);
O(mk("ONE REPOSITORY", "green wide"), E.one - .2, E.read - .25, TOP);
O(mk("READ ONLY", "green wide"), E.read - .2, E.expire - .25, TOP);
O(mk("IT EXPIRES", "green wide"), E.expire - .2, E.ask - .25, TOP);
O(mk("ASK BEFORE WRITING", "green wide"), E.ask - .2, E.little - .3, TOP);
O(lab("LITTLE TO REACH", "cyan wide"), E.little - .2, E.small - .4, TOP);
O(name("SMALL KEY,", "SMALL DAMAGE"), E.small - .3, END + 1, TOP);
const FLASHES = [[E.private, .4], [E.mistake, .35]];
