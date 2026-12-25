// ================= RETRY: a server, phones, a storm of requests, spacing them out =================
flat(80, 80, 0xd8ccd6, 0, -.01, 0);
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if ((i + j) % 2 === 0) flat(1.2, 1.2, 0xe2d7e0, i * 1.2, 0, j * 1.2);
[[-13, -20, 6], [3, -24, 8], [15, -19, 6]].forEach(([x, z, r]) => { const h = sph(r, M(0x9fd0b0), x, -r * .45, z, scene, false, 28); h.scale.y = .8; });
const CLOUDS = [[-6, 6.5, -12], [4, 8.6, -13], [8, 5.4, -10]].map(([x, y, z]) => { const g = grp(x, y, z); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .4]].forEach(([a, b, r]) => sph(r, M(0xffffff), a, b, 0, g, false)); return g; });

const SRV = grp(0, 0, -1.0); box(1.0, 1.35, .6, M(0x55607e), 0, .68, 0, SRV, .06); const OKL = sph(.11, BASIC(0x3ddc84), 0, 1.1, .32, SRV, false, 10); const BADL = sph(.12, BASIC(0xff4d4f), 0, 1.1, .325, SRV, false, 10); box(.66, .06, .03, M(0x2b2733), 0, .65, .31, SRV, 0, false); textPlane("SERVER", .8, .18, 0, .35, .32, SRV, "#fffdf4", "#1d1a1f", 90);
const PHONES = Array.from({ length: 15 }, (_, i) => { const row = Math.floor(i / 5), col = i % 5; const g = grp((col - 2) * .5 + (row % 2) * .2, 0, .9 + row * .55); box(.24, .42, .05, M(0x2b2733), 0, .24, 0, g, .02); box(.18, .32, .02, BASIC(0x6fb1f5), 0, .25, .032, g, 0, false); const req = sph(.075, M(0xffcf3f), 0, 0, 0, scene, false, 8); return { g, req, home: g.position.clone() }; });
const WAIT = board(1.2, .5, 440, 190, (g, w, h, s) => { card(g, w, h, "#2e3a5c"); word(g, "wait " + s, w / 2, h / 2 + 4, 64, "#ffcf3f"); }, -.2, 2.25, .2, scene, "1s");
const RAND = board(1.15, .5, 420, 190, (g, w, h) => { card(g, w, h, "#38a870"); word(g, "\uD83C\uDFB2 random delay", w / 2, h / 2 + 4, 48, "#fff"); }, -.1, 2.25, .2, scene, "");
const CAP = board(.95, .48, 360, 180, (g, w, h) => { card(g, w, h, "#fffdf4"); word(g, "max 3 tries", w / 2, h / 2 + 4, 58, "#c92a2a"); }, -.1, 2.25, .2, scene, "");
const BRK = grp(0, 0, .1); box(1.7, .1, .1, M(0xd83b46), 0, .62, 0, BRK, .01); [-.82, .82].forEach(x => cyl(.06, .06, .68, M(0x55536a), x, .33, 0, BRK)); textPlane("CIRCUIT BREAKER", 1.2, .18, 0, .9, .09, BRK, "#d83b46", "#ffffff", 80);

addOutlines();

const _sky = new THREE.Color();
function updateWorld(t) {
  const danger = Math.max(bump(t, E.hiccup, E.wait - .3, .5) * .6, bump(t, E.mistake, E.random - .3, .4) * .4);
  _sky.copy(SKY).lerp(DANGER, danger); scene.fog.color.copy(_sky); renderer.setClearColor(_sky);
  CLOUDS.forEach((c, i) => c.position.x += Math.sin(t * .08 + i) * .0006);

  const down = t > E.hiccup && t < E.wait - .2;
  OKL.visible = !down && !(t > E.mistake && t < E.random); BADL.visible = !OKL.visible;
  SRV.position.x = down ? Math.sin(t * 40) * (t > E.again ? .07 : .025) : 0; SRV.rotation.z = t > E.knocking && t < E.wait - .2 ? -.22 * sm(E.knocking, E.knocking + .5, t) : 0;
  const many = t > E.million - .3;
  PHONES.forEach((p, i) => {
    if (i !== 7) pop(p.g, t, E.million - .3 + i * .04, END + 2); else p.g.visible = true;
    const shown = (i === 7 || many) && t > E.retry - .3;
    let speed = .8, offset = 0;
    if (t > E.again) speed = 1.6;
    if (t > E.wait) { speed = .55; offset = 0; }
    if (t > E.random) { speed = .55; offset = (i * .618) % 1; }
    const u = (t * speed + offset) % 1;
    const stopped = (t > E.stop && i % 3 !== 0) || (t > E.pause);
    p.req.visible = shown && !stopped && u < .7;
    const k = u / .7;
    p.req.position.set(lerp(p.home.x, (i % 5 - 2) * .12, k), .55 + Math.sin(k * PI) * .8, lerp(p.home.z, -.65, k));
  });
  pop(WAIT, t, E.wait - .15, E.enough - .2); WAIT.set(t > E.four - .1 ? "4s" : t > E.two - .1 ? "2s" : "1s");
  pop(RAND, t, E.random - .15, E.limit - .2); pop(CAP, t, E.limit - .15, E.pause - .3); pop(BRK, t, E.pause - .15, E.guest - .3);
  sparks(t, [[E.hiccup, V(0, 1.2, -.6)], [E.knocking, V(0, .9, -.6)], [E.random + .2, V(0, 1.4, .6)], [E.pause, V(0, .8, .2)]]);
}

const KF = [
  { t: 0, p: push([1.8, 2.8, 7.4], [-.6, 2.0, 5.6], 0, 2.6), l: V(0, .7, .2), f: 39, g: .01 },
  { t: E.hiccup - .3, p: V(.8, 3.8, 8.0), l: V(0, .7, .2), f: 41, g: 1.2 },
  { t: E.knocking - .5, p: V(-1.2, 3.0, 6.4), l: V(0, .9, -.3), f: 40, g: 1.0 },
  { t: E.wait - .3, p: V(0, 4.0, 8.0), l: V(0, .9, .2), f: 41, g: 1.0 },
  { t: E.mistake - .5, p: V(1.2, 3.4, 7.6), l: V(0, .9, .2), f: 41, g: 1.0 },
  { t: E.limit - .3, p: V(-.8, 3.6, 7.6), l: V(0, .9, .3), f: 41, g: 1.0 },
  { t: E.guest - .4, p: push([.4, 3.2, 7.2], [1.0, 4.4, 10.0], E.guest - .4, END), l: V(0, .9, 0), f: 41, g: 1.2 },
];

O(tag("FAILED? TRY AGAIN"), .1, E.retry - .1, TOP);
O(mk("ONE RETRY", "green wide"), E.retry, E.hiccup - .15, TOP);
O(mx("A MILLION APPS FAIL", "red wide"), E.hiccup, E.again - .9, TOP);
O(mx("ALL RETRY AT ONCE", "red wide"), E.again - .8, E.fixed - .15, TOP);
O(stamp("STILL DOWN"), E.fixed, E.wait - .3, FX(540, 370), { slam: 1, rot: -6 });
O(mk("WAIT LONGER EACH TIME", "green"), E.wait - .2, E.enough - .2, TOP);
O(lab("ENOUGH?", "cyan wide"), E.enough, E.mistake - .1, TOP);
O(stamp("BIG MISTAKE"), E.mistake, E.random - .25, FX(540, 370), { slam: 1, rot: 6 });
O(mk("SPREAD THEM OUT", "green"), E.random - .2, E.limit - .2, TOP);
O(mk("LIMIT THE TRIES", "green"), E.limit - .1, E.pause - .35, TOP);
O(mk("PAUSE ALL CALLS", "green"), E.pause - .25, E.guest - .4, TOP);
O(name("RETRY LIKE A", "POLITE GUEST"), E.guest - .35, END + 1, TOP);
const FLASHES = [[E.hiccup, .35], [E.fixed, .35], [E.mistake, .3]];
