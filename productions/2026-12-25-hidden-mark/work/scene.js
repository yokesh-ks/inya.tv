// ================= HIDDEN MARK: a framed picture, a label, a pixel watermark, a file note, a magnifier =================
flat(80, 80, 0xe2dac6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xeae3d2, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const PIC = board(1.5, 1.15, 520, 400, (g, w, h, s) => { card(g, w, h, "#fffdf4"); g.fillStyle = "#8fc7ee"; g.fillRect(28, 28, w - 56, h - 56); g.fillStyle = "#ffcf3f"; g.beginPath(); g.arc(w * .75, 105, 42, 0, 7); g.fill(); g.fillStyle = "#38a870"; g.beginPath(); g.moveTo(28, h - 28); g.lineTo(190, 150); g.lineTo(330, h - 28); g.fill(); g.fillStyle = "#2f8a5c"; g.beginPath(); g.moveTo(200, h - 28); g.lineTo(370, 200); g.lineTo(w - 28, h - 28); g.fill(); if (s.includes("W")) { g.fillStyle = "rgba(255,255,255,.75)"; for (let x = 60; x < w - 50; x += 55) for (let y = 60; y < h - 50; y += 55) g.fillRect(x + (y % 110 ? 14 : 0), y, 12, 12); } if (s.includes("L")) { g.fillStyle = "#1d1a1f"; g.fillRect(40, h - 100, 220, 60); word(g, "AI made", 150, h - 70, 42, "#fff"); } }, 0, 1.3, 0, scene, "");
const CUT = box(.7, .05, .05, M(0xe5484d), -.35, .98, .1, scene, .005);
const NOTE = board(.95, .48, 360, 180, (g, w, h) => { card(g, w, h, "#ffcf3f"); word(g, "file note", w / 2, 58, 44, "#1d1a1f"); word(g, "made with AI", w / 2, 122, 42, "#1d1a1f"); }, .5, 2.25, .1, scene, "");
const LENS = grp(); mesh(new THREE.TorusGeometry(.3, .05, 8, 24), M(0x55607e), 0, 0, 0, LENS); box(.08, .4, .07, M(0x55607e), .27, -.38, 0, LENS, .01).rotation.z = .65;
const WHO = board(.95, .42, 360, 160, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "who posted it?", w / 2, h / 2 + 4, 42, "#fff"); }, -.35, 2.25, .1, scene, "");

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.mistake, E.check - .2, .3) * .55);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const label = t > E.label && t < E.crop + .6, mark = t > E.water && t < E.note + 9 ? 1 : (t > E.detect + .5 && t < E.check ? 1 : 0);
  PIC.set((label ? "L" : "") + (mark ? "W" : ""));
  CUT.visible = t > E.crop && t < E.crop + .9; CUT.position.x = -.35 + Math.sin(t * 9) * .12;
  pop(NOTE, t, E.note - .2, E.detect - .3); if (t > E.shot + .6 && t < E.detect - .3) NOTE.position.y = 2.25 - 2.2 * sm(E.shot + .6, E.shot + 1.3, t); else NOTE.position.y = 2.25;
  LENS.visible = t > E.detect && t < E.check; LENS.position.set(Math.sin((t - E.detect) * 2.2) * .45, 1.3 + Math.cos((t - E.detect) * 2.2) * .25, .5);
  pop(WHO, t, E.check - .1, E.clue - .3);
  sparks(t, [[E.label, V(-.4, 1.0, .4)], [E.water, V(0, 1.3, .4)], [E.note, V(.5, 2.25, .4)], [E.detect + .5, V(0, 1.3, .6)], [E.clue, V(0, 1.3, .6)]]);
}

const KF = [
  { t: 0, p: push([.7, 2.2, 5.6], [-.8, 2.0, 4.6], 0, 2.4), l: V(0, 1.3, 0), f: 40, g: .01 },
  { t: E.europe - .3, p: V(0, 2.4, 6.8), l: V(0, 1.2, 0), f: 41, g: 1.0 },
  { t: E.crop - .3, p: V(-.9, 2.2, 6.0), l: V(0, 1.1, 0), f: 40, g: 1.0 },
  { t: E.water - .3, p: V(.7, 2.3, 6.0), l: V(0, 1.2, 0), f: 40, g: 1.0 },
  { t: E.note - .3, p: V(0, 2.4, 7.0), l: V(.1, 1.3, 0), f: 41, g: 1.0 },
  { t: E.detect - .3, p: V(.9, 2.4, 6.4), l: V(0, 1.2, 0), f: 40, g: 1.0 },
  { t: E.check - .3, p: V(-.7, 2.4, 6.8), l: V(0, 1.3, 0), f: 41, g: 1.0 },
  { t: E.clue - .4, p: push([0, 2.4, 6.8], [1.1, 3.0, 8.4], E.clue - .4, END), l: V(0, 1.1, 0), f: 40, g: 1.2 },
];

O(tag("A MACHINE MADE THIS"), .1, E.europe - .25, TOP);
O(lab("EUROPE: MARK IT", "cyan wide"), E.europe - .2, E.label - .25, TOP);
O(mk("1. A LABEL", "green wide"), E.label - .2, E.crop - .25, TOP);
O(mx("CROPPED OFF", "red wide"), E.crop - .2, E.water - .25, TOP);
O(mk("2. A HIDDEN MARK", "green wide"), E.water - .2, E.note - .25, TOP);
O(mk("3. A FILE NOTE", "green wide"), E.note - .2, E.shot - .25, TOP);
O(mx("NOTE LOST", "red wide"), E.shot - .2, E.detect - .25, TOP);
O(mk("4. A DETECTOR", "green wide"), E.detect - .2, E.mistake - 1.4, TOP);
O(lab("NO MARK = REAL?", "yel wide"), E.mistake - 1.3, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.check - .2, FX(540, 370), { slam: 1, rot: -6 });
O(mk("CHECK THE SOURCE", "green wide"), E.check - .1, E.clue - .3, TOP);
O(name("A MARK IS A CLUE,", "NOT A PROOF"), E.clue - .2, END + 1, TOP);
const FLASHES = [[E.mistake, .35]];
