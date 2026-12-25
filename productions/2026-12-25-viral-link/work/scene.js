// ================= VIRAL LINK: a small house-server, a queue at the door, copies around town =================
flat(80, 80, 0xd9cfae, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe3d9b9, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

// your small computer, in a little house
const HOUSE = grp(0, 0, -.9); box(1.0, .85, .6, M(0xfffdf4), 0, .43, 0, HOUSE, .03); const roof = mesh(new THREE.ConeGeometry(.82, .5, 4), M(0xd83b46), 0, 1.1, 0, HOUSE); roof.rotation.y = PI / 4; box(.28, .46, .04, M(0x8a5a3a), 0, .23, .31, HOUSE, .01);
textPlane("YOUR BLOG", .95, .18, 0, 1.55, .1, HOUSE, "#2e3a5c", "#ffffff", 80);
const BIG = grp(0, 0, -.9); box(1.3, 1.35, .7, M(0x55607e), 0, .68, 0, BIG, .05); [0, 1, 2, 3].forEach(k => box(.9, .08, .03, M(0x2b2733), 0, .3 + k * .28, .36, BIG, 0, false)); textPlane("BIGGER BOX", 1.0, .18, 0, 1.6, .1, BIG, "#2e3a5c", "#ffffff", 80);
const DB = grp(1.15, 0, -1.2); [0, 1, 2].forEach(k => cyl(.25, .25, .17, M(0xf2a65a), 0, .12 + k * .2, 0, DB)); textPlane("DATABASE", .6, .14, 0, .82, .15, DB, "#fffdf4", "#1d1a1f", 90);
const PAGE = () => { const g = grp(); box(.24, .3, .02, M(0xfffdf4), 0, 0, 0, g, .005); [.07, 0, -.07].forEach(y => box(.16, .022, .024, M(0x6fb1f5), 0, y, 0, g, 0, false)); return g; };
const BUILD = [0, 1, 2].map(PAGE); const SAVED = PAGE();

// the crowd queueing
const SHIRTS = [0x4f8ef0, 0xd83b46, 0x38a870, 0xf2a65a, 0x8d86b8, 0x3b3848];
const CROWD = Array.from({ length: 21 }, (_, i) => { const row = Math.floor(i / 3), col = i % 3; const g = grp((col - 1) * .34 + (row % 2) * .1, 0, .2 + row * .42); const p = person(SHIRTS[i % 6], g, i % 3 ? 0x4a3428 : 0x1d1a1f); g.scale.setScalar(.5); g.rotation.y = PI; return { g, home: g.position.clone() }; });
const SHARE = board(.95, .62, 380, 250, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "@bigaccount", w / 2, 55, 40, "#1d4f9c"); word(g, "\"read this!\"", w / 2, 130, 42, "#1d1a1f"); word(g, "yourblog", w / 2, 200, 34, "#6b5a4a"); }, -1.2, 1.95, .2, scene, "");
const SPIN = board(.8, .55, 300, 210, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "\u23F3", w / 2, 70, 66, "#1d1a1f"); word(g, "loading...", w / 2, 155, 40, "#c92a2a"); }, .95, 1.85, .3, scene, "");

// copies around town, on a map of little boxes
const EDGES = [[-1.2, -.3, "ASIA"], [1.2, -.3, "EUROPE"], [-1.1, 1.8, "AMERICA"], [1.1, 1.8, "AFRICA"]].map(([x, z, n]) => { const g = grp(x, 0, z); box(.5, .42, .36, M(0x38a870), 0, .22, 0, g, .04); const pg = PAGE(); g.add(pg); pg.position.set(0, .65, 0); textPlane(n, .62, .14, 0, 1.0, .05, g, "#fffdf4", "#14663a", 90); return { g, pg }; });
const REFRESH = board(.9, .55, 340, 210, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "\u21BB REFRESH", w / 2, 75, 46, "#fff"); word(g, "the copies", w / 2, 145, 40, "#fff"); }, 0, 2.0, .2, scene, "");
const LIMIT = grp(0, 0, .75); box(1.3, .09, .09, M(0xffcf3f), 0, .48, 0, LIMIT, .01); [-.62, .62].forEach(x => cyl(.05, .05, .55, M(0x55536a), x, .27, 0, LIMIT)); textPlane("RATE LIMIT", .9, .17, 0, .72, .08, LIMIT, "#ffcf3f", "#1d1a1f", 80);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.thousands, E.buy, .5) * .5, bump(t, E.mistake, E.add - .3, .4) * .45);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  pop(SHARE, t, E.shares - .2, E.thousands + 1.2); SHARE.rotation.z = Math.sin(t * 6) * .07;
  const cdn = sm(E.copies - .2, E.copies + 1.2, t);
  CROWD.forEach((c, i) => { const at = i < 3 ? .1 + i * .15 : E.thousands - .3 + (i - 3) * .07; pop(c.g, t, at, END + 2); const e = EDGES[i % 4].g.position; const tx = e.x + ((i % 3) - 1) * .24, tz = e.z + .45 + Math.floor(i / 12) * .3;
    const go = i < 3 ? sm(E.one - .3, E.one + .9, t) : cdn; c.g.position.x = lerp(c.home.x, tx, go); c.g.position.z = lerp(c.home.z, tz, go); c.g.position.y = Math.abs(Math.sin(t * 5 + i)) * (t > E.line && t < E.buy ? .08 : .02); });
  HOUSE.position.x = t > E.line && t < E.buy ? Math.sin(t * 45) * .045 : 0;
  HOUSE.visible = t < E.buy - .1 || t > E.better - .1; BIG.visible = false; pop(BIG, t, E.buy - .1, E.better - .1); BIG.position.x = t > E.wave ? Math.sin(t * 45) * .04 : 0;
  pop(DB, t, E.every - .2, E.better - .1);
  BUILD.forEach((p, i) => { p.visible = t > E.every && t < E.buy; const u = (t * 1.3 + i / 3) % 1; p.position.set(lerp(1.15, 0, u), .9 + Math.sin(u * PI) * .5, lerp(-1.2, -.4, u)); });
  SAVED.visible = t > E.once && t < E.copies + .4; const su = eOut(seg(t, E.once, E.save)); SAVED.position.set(0, lerp(.8, 1.95, su), -.3); SAVED.scale.setScalar(1.4 + bump(t, E.save, E.save + .8, .2) * .8);
  SPIN.visible = false; pop(SPIN, t, E.stops - .2, E.buy - .2);
  EDGES.forEach((e, i) => { pop(e.g, t, E.copies - .2 + i * .14, E.one - .1); e.pg.scale.setScalar(1 + (t > E.edit && t < E.add ? bump(t, E.refresh + i * .1, E.refresh + .7 + i * .1, .2) : 0) * .7); e.pg.rotation.y = t > E.refresh ? eOut(seg(t, E.refresh + i * .1, E.refresh + .7 + i * .1)) * PI * 2 : 0; });
  pop(REFRESH, t, E.edit - .1, E.add - .15);
  pop(LIMIT, t, E.add - .1, E.one - .1);
  sparks(t, [[E.shares, V(-1.2, 1.95, .3)], [E.save, V(0, 1.95, -.2)], [E.nearby, V(0, 1.2, .5)], [E.one, V(0, 1, .2)]]);
}

const KF = [
  { t: 0, p: push([2.6, 4.0, 9], [1.0, 2.0, 5.4], 0, 2.6), l: V(0, .8, -.4), f: 39, g: .01 },
  { t: E.shares - .3, p: V(-1.2, 2.3, 5.8), l: V(-.4, 1.2, -.3), f: 39, g: 1.0 },
  { t: E.thousands - .3, p: V(2.6, 3.6, 7.2), l: V(0, .6, .5), f: 40, g: 1.2 },
  { t: E.every - .3, p: V(-2.4, 3.0, 4.8), l: V(.3, .7, -.6), f: 40, g: 1.2 },
  { t: E.line - .3, p: V(1.8, 2.8, 6.4), l: V(0, .8, .1), f: 40, g: 1.0 },
  { t: E.buy - .3, p: V(.8, 2.6, 6.2), l: V(0, .9, -.5), f: 39, g: 1.0 },
  { t: E.better - .3, p: V(-.8, 2.4, 5.6), l: V(0, 1.2, -.5), f: 38, g: 1.0 },
  { t: E.copies - .3, p: V(0, 5.8, 10.4), l: V(0, .2, .5), f: 41, g: 1.3 },
  { t: E.nearby - .3, p: orbit([0, 5.4, 10.0], E.nearby, 1.4), l: V(0, .3, .4), f: 41, g: 1.0 },
  { t: E.mistake - .3, p: V(.6, 3.2, 7.4), l: V(0, .9, .2), f: 40, g: 1.0 },
  { t: E.add - .3, p: V(1.4, 2.6, 5.4), l: V(0, .6, .2), f: 39, g: 1.0 },
  { t: E.one - .3, p: push([.4, 2.4, 6.2], [1.0, 4.4, 10.8], E.one, END), l: V(0, .7, .2), f: 40, g: 1.2 },
];

O(tag("ONE SMALL COMPUTER"), .1, E.happy - .15, TOP);
O(mk("A FEW READERS", "green"), E.happy, E.shares - .2, TOP);
O(lab("BIG ACCOUNT SHARES IT", "yel wide"), E.shares, E.thousands - .15, TOP);
O(mx("ALL AT ONCE", "red wide"), E.thousands, E.every - .15, TOP);
O(mx("REBUILDS EVERY TIME", "red"), E.every, E.line - .15, TOP);
O(stamp("SITE DOWN"), E.stops, E.buy - .2, FX(540, 370), { slam: 1, rot: -6 });
O(lab("BIGGER COMPUTER?", "cyan wide"), E.buy, E.wave - .3, TOP);
O(lab("UNTIL THE NEXT WAVE", "red wide"), E.wave - .25, E.better - .15, TOP);
O(mk("BUILD ONCE, SAVE IT", "green"), E.better, E.copies - .2, TOP);
O(name("CONTENT DELIVERY", "NETWORK"), E.cdn - .2, E.nearby - .15, TOP);
O(mk("A COPY NEARBY", "green wide"), E.nearby, E.mistake - .15, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.edit - .15, FX(540, 370), { slam: 1, rot: 6 });
O(mk("EDITED? REFRESH", "green"), E.edit, E.add - .15, TOP);
O(mk("ADD A LIMIT", "green wide"), E.add, E.one - .15, TOP);
O(tag("ONE LINK, ONE CROWD"), E.one, E.never - .5, TOP);
O(name("KEEP THE CROWD", "OFF YOUR COMPUTER"), E.never - .4, END + 1, TOP);
const FLASHES = [[E.thousands, .3], [E.stops, .35], [E.mistake, .3]];
