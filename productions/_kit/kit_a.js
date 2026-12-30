const END = E.end;
const SKY = new THREE.Color(0xcfe9f4), NIGHT = new THREE.Color(0x3b3f6e), DANGER = new THREE.Color(0xf2b8ae);
scene.fog = new THREE.Fog(SKY.getHex(), 22, 55);
const hemi = new THREE.HemisphereLight(0xffffff, 0x9a90a8, 1.3); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff6e6, 1.25); key.position.set(-3, 7, 5); scene.add(key);

const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const cyl = (rt, rb, h, mat, x, y, z, parent = scene, ol = true, s = 18) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, parent, ol);
const flat = (w, d, color, x, y, z, parent = scene) => { const m = mesh(new THREE.PlaneGeometry(w, d), M(color), x, y, z, parent, false); m.rotation.x = -PI / 2; return m; };
const pop = (g, t, at, out) => { let s = backOut(seg(t, at, at + .4)); if (out !== undefined) s *= 1 - sm(out, out + .3, t); g.visible = s > .001; g.scale.setScalar(Math.max(s, .001)); };
function textPlane(txt, w, h, x, y, z, parent = scene, bg = "#2e3a5c", fg = "#ffffff", px = 64) {
  const tex = ctex(512, Math.round(512 * h / w), (g, cw, ch) => { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, cw, ch, 24); g.fill(); g.fillStyle = fg; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; let f = px; while (g.measureText(txt).width > cw - 36 && f > 12) g.font = "900 " + --f + "px Arial"; g.fillText(txt, cw / 2, ch / 2 + 4); });
  return mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
}
function board(w, h, cw, ch, draw, x, y, z, parent, init) {
  const tex = ctex(cw, ch, (g, a, b, s = init) => draw(g, a, b, s));
  const m = mesh(new THREE.PlaneGeometry(w, h), BASIC(0xffffff, { map: tex, transparent: true }), x, y, z, parent, false);
  let last = String(init); m.set = s => { if (String(s) !== last) { last = String(s); redraw(tex, s); } }; return m;
}
const card = (g, w, h, fill) => { g.clearRect(0, 0, w, h); g.fillStyle = fill; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 24); g.fill(); g.strokeStyle = "#1d1a1f"; g.lineWidth = 9; g.stroke(); };
const word = (g, s, x, y, px, c) => { g.fillStyle = c; g.font = "900 " + px + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };

// ---------- people
function person(shirt, parent = scene, hairCol = 0x4a3428) { const g = grp(0, 0, 0, parent);
  [-.07, .07].forEach(a => cyl(.045, .045, .3, M(0x45506e), a, .15, 0, g));
  mesh(new THREE.CapsuleGeometry(.13, .2, 4, 12), M(shirt), 0, .48, 0, g);
  const head = grp(0, .82, 0, g); sph(.15, M(0xf2c29a), 0, 0, 0, head); const hair = sph(.158, M(hairCol), 0, .038, -.028, head); hair.scale.set(1, .85, .95);
  const eyes = [-.052, .052].map(a => sph(.019, BASIC(0x1d1a1f), a, 0, .146, head, false, 8));
  const smile = mesh(new THREE.TorusGeometry(.04, .009, 6, 12, PI), BASIC(0x1d1a1f), 0, -.05, .14, head, false); smile.rotation.z = PI;
  const frown = mesh(new THREE.TorusGeometry(.036, .009, 6, 12, PI), BASIC(0x1d1a1f), 0, -.085, .14, head, false);
  const brows = [-1, 1].map(s => { const b = box(.07, .016, .012, BASIC(0x1d1a1f), s * .055, .048, .147, head, 0, false); b.rotation.z = s * .45; return b; });
  const arms = [-1, 1].map(s => { const sh = grp(s * .16, .6, 0, g); cyl(.032, .032, .26, M(shirt), 0, -.12, 0, sh); sph(.042, M(0xf2c29a), 0, -.26, 0, sh); sh.rotation.z = s * .12; return sh; });
  [-.148, .148].forEach(a => sph(.032, M(0xf2c29a), a, -.01, 0, head, false, 10));
  sph(.022, M(0xe8ad85), 0, -.018, .152, head, false, 10);
  const collar = mesh(new THREE.TorusGeometry(.075, .018, 8, 20), M(0xfffdf4), 0, .675, 0, g, false); collar.rotation.x = PI / 2;
  [-.07, .07].forEach(a => box(.1, .06, .15, M(0x2b2733), a, .03, .025, g, .025));
  const face = mood => { smile.visible = mood === "smile" || mood === "sly"; frown.visible = mood === "sad"; brows.forEach(b => b.visible = mood === "sly"); };
  face("smile"); return { g, head, arms, eyes, face }; }
const bubble = (txt, x, y, z, col = "#1d1a1f") => { const g = grp(x, y, z); board(.82, .34, 360, 150, (c, w, h) => { card(c, w, h, "#fffdf4"); word(c, txt, w / 2, h / 2 + 4, Math.min(54, Math.round(480 / txt.length)), col); }, 0, 0, 0, g, ""); const tail = mesh(new THREE.ConeGeometry(.07, .14, 3), M(0xfffdf4), 0, -.22, 0, g); tail.rotation.z = PI; return g; };
const SPARKS = Array.from({ length: 14 }, () => { const s = sph(.05, BASIC(0xffd84a), 0, 0, 0, scene, false, 8); s.visible = false; return s; });
const orbit = (c, at, r = .35) => t => V(c[0] + Math.sin((t - at) * .5) * r, c[1], c[2]);
const push = (a, b, t0, t1) => t => vl(V(...a), V(...b), ease(seg(t, t0, t1)));
// ---------- overlays
const ovl = document.getElementById("ovl"), OVS = [];
function O(html, a, b, pos, o = {}) { const d = document.createElement("div"); d.className = "ov"; d.innerHTML = html; ovl.insertBefore(d, document.getElementById("flash")); OVS.push({ d, a, b, pos, o }); return d; }
const FX = (x, y) => () => [x, y];
const lab = (txt, cls = "") => `<div class="lab ${cls}">${txt}</div>`;
const mx = (txt, cls = "") => `<div class="r2"><div class="mk x">\u2715</div>${lab(txt, cls)}</div>`;
const mk = (txt, cls = "") => `<div class="r2"><div class="mk ok">\u2713</div>${lab(txt, cls)}</div>`;
const tag = txt => `<div class="pill tag">${txt}</div>`;
const name = (top, txt) => `<div class="lab big"><small>${top}</small>${txt}</div>`;
const stamp = txt => `<div class="stamp" style="color:#c92a2a;border-color:#c92a2a">${txt}</div>`;
const badge = (b, s) => `<div class="badge"><b>${b}</b><span>${s}</span></div>`;
const TOP = FX(540, 310);
document.head.insertAdjacentHTML("beforeend", "<style>.ov .lab:not(.big){background:#2b2733;padding:14px 30px;border-radius:30px;border:6px solid #1d1a1f;box-shadow:0 7px 0 #1d1a1f}.ov{max-width:1040px !important}.ov .r2{width:max-content;max-width:1040px;flex-wrap:nowrap}.ov .r2 .lab{white-space:nowrap;font-size:46px !important;width:max-content;max-width:none;flex:none}.ov .lab.big{background:#2b2733;padding:14px 40px;border-radius:30px}</style>");
