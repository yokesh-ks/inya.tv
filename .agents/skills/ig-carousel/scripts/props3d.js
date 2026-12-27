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
    label(o.text ?? "STOP", .78, .25, 0, 1.25, .08, g, RED, WHITE); },

  // { title, lines: [up to 4], alert }  a standing phone
  phone: (o, g) => {
    box(1.0, 1.7, .12, M(0x1d1a1f), 0, .9, 0, g, .09); box(.88, 1.52, .02, BASIC(o.alert ? 0xffe1d9 : 0xdfeaf5), 0, .9, .07, g, 0, false);
    if (o.title) label(o.title, .8, .26, 0, 1.45, .1, g, o.alert ? RED : "#ffb52e", o.alert ? WHITE : "#1d1a1f");
    (o.lines ?? []).slice(0, 4).forEach((t, i) => label(t, .78, .2, 0, 1.13 - i * .24, .1, g)); },

  // { names: [4], tag }  a video call on a big screen
  videocall: (o, g) => {
    box(1.9, 1.35, .1, M(0x45506e), 0, 1.0, 0, g, .05); cyl(.07, .07, .34, M(0x45506e), 0, .2, 0, g); box(.8, .06, .4, M(0x45506e), 0, .03, 0, g, .02);
    const tiles = [[-.45, 1.3], [.45, 1.3], [-.45, .68], [.45, .68]], shirts = ["green", "blue", "red", "yellow"];
    tiles.forEach(([x, y], i) => { box(.84, .57, .02, BASIC(0x1b2333), x, y, .06, g, 0, false);
      const p = person(SHIRTS[shirts[i]], g); p.g.scale.setScalar(.6); p.g.position.set(x, y - .43, .16);
      if (o.names?.[i]) label(o.names[i], .5, .13, x, y - .22, .3, g); });
    if (o.tag) label(o.tag, 1.0, .28, 0, 1.82, .1, g, RED, WHITE); },

  // { tag }  bundles of notes with coins
  money: (o, g) => {
    for (let i = 0; i < 4; i++) { box(.86, .16, .5, M(0x38c172), i % 2 ? .04 : -.04, .09 + i * .17, 0, g, .02); box(.22, .17, .51, M(0xfffdf4), i % 2 ? .04 : -.04, .09 + i * .17, 0, g); }
    [0, 1, 2].forEach(i => cyl(.15, .15, .06, M(0xffb52e), .62, .04 + i * .07, .15, g));
    if (o.tag) label(o.tag, 1.0, .28, 0, .95, .1, g); },

  // { text, bad }  a speech bubble on a stick
  bubble: (o, g) => {
    cyl(.025, .025, .8, M(0x6d768c), 0, .4, -.05, g);
    box(1.5, .62, .1, M(o.bad ? 0xd63a1e : 0xfffdf4), 0, 1.1, 0, g, .1);
    label(o.text ?? "hi", 1.36, .4, 0, 1.1, .07, g, o.bad ? RED : "#fffdf4", o.bad ? WHITE : "#1d1a1f"); },

  // { ok, text }  a big tick or cross on a post
  mark: (o, g) => {
    cyl(.04, .04, .6, M(0x6d768c), 0, .3, 0, g);
    cyl(.45, .45, .1, M(o.ok ? 0x38c172 : 0xd63a1e), 0, 1.0, 0, g).rotation.x = PI / 2;
    const bar = (w, x, y, r) => { box(w, .1, .06, BASIC(0xffffff), x, y, .08, g, .02, false).rotation.z = r; };
    if (o.ok) { bar(.26, -.13, .95, -.75); bar(.5, .1, 1.03, .8); } else { bar(.52, 0, 1.0, .785); bar(.52, 0, 1.0, -.785); }
    if (o.text) label(o.text, 1.0, .26, 0, 1.68, .05, g); },

  // { text, open }  a padlock
  lock: (o, g) => {
    const s = mesh(new THREE.TorusGeometry(.3, .08, 10, 28, PI), M(0x8b95ab), o.open ? .28 : 0, o.open ? .98 : .82, 0, g); s.rotation.z = o.open ? -.5 : 0;
    box(.86, .72, .34, M(0xffb52e), 0, .44, 0, g, .1);
    cyl(.08, .08, .04, BASIC(0x1d1a1f), 0, .52, .19, g, false).rotation.x = PI / 2; box(.07, .2, .03, BASIC(0x1d1a1f), 0, .39, .19, g, 0, false);
    if (o.text) label(o.text, 1.1, .28, 0, 1.5, .05, g); },

  // { items: [up to 5], title }  stacked word blocks, first item on top
  blocks: (o, g) => {
    const it = (o.items ?? []).slice(0, 5), cols = [0xffb52e, 0x6fb1f5, 0x38c172, 0xf2a0c0, 0xfffdf4];
    it.forEach((t, i) => { const y = .17 + (it.length - 1 - i) * .36, x = i % 2 ? .06 : -.06;
      box(1.2, .33, .34, M(cols[i % 5]), x, y, 0, g, .04); label(t, 1.04, .23, x, y, .19, g); });
    if (o.title) label(o.title, 1.3, .27, 0, it.length * .36 + .25, .1, g, RED, WHITE); },

  // { text }  a microphone with sound rings
  mic: (o, g) => {
    cyl(.28, .32, .08, M(0x45506e), 0, .04, 0, g); cyl(.04, .04, .7, M(0x45506e), 0, .42, 0, g);
    mesh(new THREE.CapsuleGeometry(.2, .28, 6, 18), M(0x8b95ab), 0, 1.05, 0, g);
    [.38, .54].forEach(r => [0, PI].forEach(a => { mesh(new THREE.TorusGeometry(r, .03, 8, 20, 1.3), M(0xd63a1e), 0, 1.05, 0, g).rotation.z = a - .65; }));
    if (o.text) label(o.text, 1.1, .28, 0, 1.75, .05, g); },

  // { heights: [bars], text }  a sound wave
  wave: (o, g) => {
    const h = o.heights ?? [.2, .45, .8, .35, 1.0, .6, .3, .7, .4, .15];
    box(h.length * .15 + .1, .07, .2, M(0x45506e), 0, .04, 0, g, .02);
    h.forEach((v, i) => box(.1, v, .1, M(0x6fb1f5), (i - (h.length - 1) / 2) * .15, .08 + v / 2, 0, g, .04));
    if (o.text) label(o.text, 1.2, .28, 0, 1.35, .05, g); },

  // { text }  a magnifying glass on a stand
  magnifier: (o, g) => {
    mesh(new THREE.TorusGeometry(.4, .07, 10, 36), M(0x45506e), 0, 1.0, 0, g);
    cyl(.38, .38, .02, BASIC(0xeaf6ff, { transparent: true, opacity: .75 }), 0, 1.0, 0, g, false).rotation.x = PI / 2;
    limb(V(.27, .73, 0), V(.55, .06, 0), .08, .08, M(0x6b4426), g);
    if (o.text) label(o.text, .66, .24, 0, 1.0, .06, g); },

  // { rows: [{ text, on }] }  a settings panel with switches
  toggles: (o, g) => {
    const rows = (o.rows ?? []).slice(0, 4), h = rows.length * .34 + .2;
    box(1.7, h, .1, M(0xfffdf4), 0, h / 2 + .1, 0, g, .06);
    rows.forEach((r, i) => { const y = h - .1 - i * .34;
      label(r.text, 1.05, .25, -.24, y, .07, g);
      box(.4, .2, .06, M(r.on === false ? 0x8b95ab : 0x38c172), .58, y, .06, g, .025);
      sph(.09, M(0xffffff), r.on === false ? .48 : .68, y, .12, g); }); },

  // { text, lines: [up to 3], stamp }  a paper document
  paper: (o, g) => {
    box(1.1, 1.45, .06, M(0xfffdf4), 0, .76, 0, g, .03);
    if (o.text) label(o.text, .96, .26, 0, 1.28, .05, g, "#ffb52e");
    (o.lines ?? []).slice(0, 3).forEach((t, i) => label(t, .9, .19, 0, .97 - i * .24, .05, g));
    for (let i = (o.lines ?? []).length; i < 4; i++) box(.8 - (i % 2) * .2, .04, .01, BASIC(0xb9c2cf), -(i % 2) * .1, .97 - i * .24, .05, g, 0, false);
    if (o.stamp) label(o.stamp, .9, .28, .1, .3, .08, g, RED, WHITE).rotation.z = .2; },

  // { tag }  a photo, plain or cut into patches
  photo: (o, g) => {
    box(1.4, 1.2, .08, M(0xfffdf4), 0, .68, 0, g, .03); box(1.22, 1.02, .02, BASIC(0x9fd4f5), 0, .68, .05, g, 0, false);
    sph(.13, BASIC(0xffd257), .34, .97, .09, g, false);
    mesh(new THREE.ConeGeometry(.42, .5, 4), M(0x38c172), -.2, .44, .06, g).scale.z = .1;
    mesh(new THREE.ConeGeometry(.34, .38, 4), M(0x2d9d5e), .27, .38, .1, g).scale.z = .1;
    if (o.grid) { for (let i = 1; i < 4; i++) { box(.025, 1.02, .02, BASIC(0x1d1a1f), -.61 + i * .305, .68, .16, g, 0, false); box(1.22, .025, .02, BASIC(0x1d1a1f), 0, .17 + i * .255, .16, g, 0, false); } }
    if (o.tag) label(o.tag, 1.1, .28, 0, 1.5, .05, g); },

  // { frames: [3 labels], title }  three film frames with a ball moving across
  film: (o, g) => {
    box(2.1, .86, .08, M(0x1d1a1f), 0, .6, 0, g, .03);
    [-.68, 0, .68].forEach((x, i) => { box(.6, .54, .02, BASIC(0x9fd4f5), x, .63, .05, g, 0, false);
      sph(.09, M(0xd63a1e), x - .16 + i * .16, .52 + [0, .2, .04][i], .11, g);
      if (o.frames?.[i]) label(o.frames[i], .54, .17, x, .26, .09, g); });
    for (let i = 0; i < 12; i++) box(.08, .05, .02, BASIC(0xfffdf4), -.95 + i * .173, .98, .05, g, 0, false);
    if (o.title) label(o.title, 1.3, .28, 0, 1.3, .05, g); },

  // { items: [up to 3], out }  a funnel with cards going in
  funnel: (o, g) => {
    cyl(.62, .12, .6, M(0x8b95ab), 0, .72, 0, g); cyl(.12, .12, .24, M(0x6d768c), 0, .32, 0, g);
    (o.items ?? []).slice(0, 3).forEach((t, i) => { label(t, .72, .2, (i - 1) * .3, 1.2 + i * .23, .25 + i * .02, g).rotation.z = (i - 1) * -.12; });
    if (o.out) label(o.out, .9, .24, 0, .11, .3, g, "#ffb52e"); }
};
