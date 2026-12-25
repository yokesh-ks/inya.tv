// ================= SIGNUP FORM: a form, a user, copies of their email, a delete button =================
flat(80, 80, 0xcdd9e0, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xd9e3e9, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const FORM = board(1.0, .78, 380, 300, (g, w, h, s) => { const [why, tick] = s.split("|"); card(g, w, h, "#fffdf4"); word(g, "sign up", w / 2, 48, 46, "#1d1a1f"); g.fillStyle = "#e4e0d8"; g.fillRect(40, 85, w - 80, 58); word(g, "you@mail", w / 2, 115, 36, "#6b6670"); if (why === "1") word(g, "why: news", w / 2, 180, 36, "#2e3a5c"); word(g, (tick === "1" ? "\u2611" : "\u2610") + " I agree", w / 2, 245, 44, "#14663a"); }, -.35, 1.75, .2, scene, "0|0");
const U = person(0xf2a65a, scene, 0x3b2b20); U.head.parent.position.set(-.85, 0, .7); U.head.parent.scale.setScalar(.85);
const COPIES = [["database", -.9, .35, -.6], ["backup", -.1, .35, -.9], ["mail tool", .7, .35, -.9], ["a sheet", 1.15, .35, -.3]].map(([n, x, y, z]) => { const g = grp(x, y, z); box(.46, .46, .32, M(0x6b7594), 0, 0, 0, g, .05); const dot = textPlane("\u2709", .26, .2, 0, 0, .17, g, "#fffdf4", "#1d1a1f", 100); textPlane(n, .55, .17, 0, .38, .1, g, "#fffdf4", "#1d1a1f", 80); return { g, dot }; });
const DEL = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#e5484d"); word(g, "delete me", w / 2, h / 2 + 4, 58, "#fff"); }, .75, 1.3, .5, scene, "");
const LOG = board(.95, .5, 360, 190, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "\u2713 agreed", w / 2, 65, 50, "#fff"); word(g, "date and text", w / 2, 135, 40, "#fff"); }, .75, 1.3, .5, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.mistake - .5, E.button - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  U.head.rotation.y = .4 + Math.sin(t * 1.3) * .1; U.face(t > E.asks && t < E.button ? "sad" : "happy");
  FORM.set((t > E.why ? "1" : "0") + "|" + (t > E.tick + .8 ? "1" : "0"));
  COPIES.forEach((c, i) => {
    c.g.visible = t > E.copies + i * .3; c.g.scale.setScalar(sm(E.copies + i * .3, E.copies + i * .3 + .3, t) * (t > E.few && t < E.copies ? 0 : 1));
    const wiped = t > E.button + .4 + i * .25;
    c.dot.visible = !wiped;
  });
  pop(DEL, t, E.asks - .1, E.record - .2); pop(LOG, t, E.record - .1, E.country - .2);
  sparks(t, [[E.data, V(-.35, 1.45, .5)], [E.tick + .8, V(-.35, 1.2, .5)], [E.asks, V(.5, 2.0, .6)], [E.button + 1.2, V(0, .5, -.5)], [E.care, V(0, 1.4, .5)]]);
}

const KF = [
  { t: 0, p: push([.8, 2.4, 6.0], [-.9, 2.2, 4.8], 0, 2.4), l: V(-.2, 1.2, 0), f: 40, g: .01 },
  { t: E.data - .3, p: V(0, 2.8, 7.2), l: V(0, 1.0, 0), f: 41, g: 1.0 },
  { t: E.why - .3, p: V(-.8, 2.6, 6.6), l: V(-.1, 1.1, 0), f: 40, g: 1.0 },
  { t: E.copies - .3, p: V(.3, 3.4, 7.4), l: V(0, .8, -.2), f: 42, g: 1.0 },
  { t: E.asks - .3, p: V(.9, 2.8, 7.0), l: V(.1, 1.0, 0), f: 41, g: 1.0 },
  { t: E.button - .3, p: V(0, 3.4, 7.4), l: V(0, .8, -.2), f: 42, g: 1.0 },
  { t: E.care - .5, p: push([0, 2.8, 7.0], [1.2, 3.6, 8.8], E.care - .5, END), l: V(0, .9, 0), f: 40, g: 1.2 },
];

O(tag("ONE EMAIL BOX"), .1, E.data - .25, TOP);
O(mx("PERSONAL DATA", "red wide"), E.data - .2, E.why - .3, TOP);
O(mk("SAY WHY", "green wide"), E.why - .2, E.tick - .25, TOP);
O(mk("THEY TICK THE BOX", "green wide"), E.tick - .2, E.few - .25, TOP);
O(mk("KEEP ONLY WHAT YOU NEED", "green"), E.few - .2, E.copies - .25, TOP);
O(mk("TRACK EVERY COPY", "green wide"), E.copies - .2, E.asks - .25, TOP);
O(lab("DELETE ME, PLEASE", "yel wide"), E.asks - .2, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.button - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("BUILD DELETE EARLY", "green wide"), E.button - .1, E.record - .2, TOP);
O(mk("RECORD CONSENT", "green wide"), E.record - .1, E.country - .2, TOP);
O(lab("CHECK YOUR COUNTRY", "cyan wide"), E.country - .1, E.care - .5, TOP);
O(name("A SMALL FORM,", "HANDLED WITH CARE"), E.care - .4, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
