// The prop library. Each entry is (options, group) => void and builds into the group at the
// origin, standing on y = 0. Placing, scaling and the camera are the stage's job.
// A carousel may add its own in work/props.js:  PROPS.kite = (o, g) => { ... };

const SHIRTS = { yellow: 0xffb52e, green: 0x38c172, blue: 0x6fb1f5, red: 0xd63a1e };
const RED = "#d63a1e", WHITE = "#ffffff";

// a paper card with a title strip and two text lines
function card(title, x, y, z, s = 1, parent = scene) { const g = grp(x, y, z, parent); box(.86, .5, .08, M(0xfffdf4), 0, 0, 0, g, .04);
  label(title, .76, .2, 0, .08, .05, g);
  [-.1, -.17].forEach((h, i) => box(.6 - i * .2, .035, .01, BASIC(0xb9c2cf), -.07 - i * .1, h, .045, g, 0, false));
  g.scale.setScalar(s); return g; }

const PROPS = {
  // { text }  a floating card
  card: (o, g) => { card(o.text ?? "chat", 0, .8, 0, 1, g); },

  // { text, tag }  a bin with a card dropping in
  bin: (o, g) => {
    cyl(.46, .38, .78, M(0x8b95ab), 0, .39, 0, g); cyl(.5, .5, .08, M(0x6d768c), 0, .8, 0, g);
    label(o.tag ?? "DELETED", .62, .2, 0, .4, .47, g, RED, WHITE);
    if (o.text) card(o.text, 0, 1.08, .05, .82, g).rotation.z = -.55; },

  // { count, unit, top }  a calendar page
  calendar: (o, g) => {
    box(1.1, 1.2, .1, M(0xfffdf4), 0, .78, 0, g, .05); box(1.1, .3, .12, M(0xd63a1e), 0, 1.23, .01, g, .03);
    label(o.top ?? "UP TO", .6, .18, 0, 1.23, .08, g, RED, WHITE);
    label(String(o.count), .9, .56, 0, .78, .07, g); label(o.unit ?? "DAYS", .7, .22, 0, .38, .07, g); },

  // { holds }  the AI, optionally holding a card
  robot: (o, g) => {
    [-.17, .17].forEach(a => cyl(.08, .09, .34, M(0x45506e), a, .17, 0, g));
    box(.74, .68, .48, M(0x6fb1f5), 0, .68, 0, g, .12);
    box(.82, .6, .52, M(0xfffdf4), 0, 1.36, 0, g, .14);
    box(.64, .36, .04, BASIC(0x1b2333), 0, 1.36, .27, g, .02, false);
    [-.14, .14].forEach(a => sph(.055, BASIC(0x6ff0c0), a, 1.4, .3, g, false));
    const grin = mesh(new THREE.TorusGeometry(.1, .018, 8, 20, PI), BASIC(0x6ff0c0), 0, 1.31, .3, g, false); grin.rotation.z = PI;
    cyl(.015, .015, .2, M(0x45506e), 0, 1.76, 0, g); sph(.07, M(0xffb52e), 0, 1.89, 0, g);
    [-.55, .34].forEach(a => sph(.1, M(0x6fb1f5), a, .68, .5, g));
    [-.4, .4].forEach((a, i) => limb(V(a, .9, 0), V(i ? .34 : -.55, .68, .5), .06, .06, M(0x45506e), g));
    if (o.holds) card(o.holds, -.12, .7, .5, .92, g).rotation.z = .08; },

  // { shirt, mood: smile|sad|sly, reach: left|right, lens, holds }  you (yellow) or a friend
  person: (o, g) => {
    const p = person(SHIRTS[o.shirt ?? "yellow"], g, 0x1d1a1f); p.g.scale.setScalar(1.3); p.face(o.mood ?? "smile");
    if (o.reach) p.arms[o.reach === "left" ? 0 : 1].rotation.z = o.reach === "left" ? -1.45 : 1.45;
    if (o.lens) { p.arms[1].rotation.z = 1.6; const l = grp(.55, 1.05, .25, g);
      mesh(new THREE.TorusGeometry(.2, .04, 10, 28), M(0x45506e), 0, 0, 0, l); limb(V(-.14, -.14, 0), V(-.3, -.3, 0), .04, .04, M(0x6b4426), l); }
    if (o.holds) card(o.holds, .45, .6, .2, .8, g); },

  // { title, items: [up to 4] }  saved things on a shelf
  shelf: (o, g) => {
    [.45, 1.05].forEach(y => box(1.9, .07, .45, M(0xd8a86a), 0, y, 0, g, .02));
    [-.95, .95].forEach(x => box(.08, 1.65, .45, M(0xb98a50), x, .82, 0, g, .02));
    const spots = [[-.45, .74], [.45, .74], [-.45, 1.34], [.45, 1.34]], items = (o.items ?? []).slice(0, 4);
    items.forEach((t, i) => { const [x, y] = items.length === 3 && i === 2 ? [0, 1.34] : spots[i]; card(t, x, y, .08, .95, g); });
    if (o.title) label(o.title, 1.5, .26, 0, 1.82, .1, g, "#ffb52e"); },

  // { text }  a judge's gavel on its block
  gavel: (o, g) => {
    cyl(.45, .5, .2, M(0x8a5a34), 0, .1, 0, g);
    const h = grp(.13, .72, 0, g); h.rotation.z = .6;
    cyl(.2, .2, .62, M(0xa56b3c), 0, 0, 0, h).rotation.z = PI / 2;
    cyl(.05, .05, .8, M(0x6b4426), 0, -.5, 0, h);
    if (o.text) label(o.text, .95, .26, 0, 1.5, 0, g); },

  // { text, tag }  a pile of cards
  stack: (o, g) => {
    for (let i = 0; i < 7; i++) card(o.text ?? "chat", i % 2 ? .04 : -.04, .25 + i * .13, 0, 1, g).rotation.x = -.12;
    if (o.tag) label(o.tag, 1.15, .26, 0, 1.38, .1, g, RED, WHITE); },

  // { screen }  a desk with a laptop
  desk: (o, g) => {
    box(1.45, .08, .7, M(0xd8a86a), 0, .55, 0, g, .02); [-.64, .64].forEach(a => box(.08, .52, .6, M(0xb98a50), a, .26, 0, g, .02));
    box(.9, .58, .05, M(0x45506e), 0, .92, -.12, g, .03); box(.8, .48, .01, BASIC(0x1b2333), 0, .92, -.09, g, 0, false);
    if (o.screen) label(o.screen, .72, .2, 0, .98, -.07, g, "#1b2333", "#6ff0c0");
    box(.8, .04, .36, M(0x6d768c), 0, .61, .14, g, .01); },

  // { text }  a stop sign on a post
  stopsign: (o, g) => {
    cyl(.05, .05, .9, M(0x6d768c), 0, .45, 0, g);
    cyl(.5, .5, .1, M(0xd63a1e), 0, 1.25, 0, g, true, 8).rotation.set(PI / 2, PI / 8, 0);
    label(o.text ?? "STOP", .78, .25, 0, 1.25, .08, g, RED, WHITE); }
};
