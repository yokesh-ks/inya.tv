const ev = x => t => typeof x === "function" ? x(t) : (x.clone ? x.clone() : x);
const INYA_SIGN = grp(0, .012, 2.35);
{ const plate = mesh(new THREE.PlaneGeometry(1.3, .4), BASIC(0x1b1c21), 0, 0, 0, INYA_SIGN, false);
  const art = mesh(new THREE.PlaneGeometry(1.18, .32), BASIC(0xffffff, { map: ctex(1540, 420, g => g.drawImage(logo, 0, 0, 1540, 420)), transparent: true }), 0, .004, 0, INYA_SIGN, false);
  plate.rotation.x = art.rotation.x = -PI / 2; }
if (typeof SIGN_AT !== "undefined") INYA_SIGN.position.set(...SIGN_AT);
function camK(i, t) { const k = KF[i], raw = { p: ev(k.p)(t), l: ev(k.l)(t), f: ev(k.f)(t) };
  if (i === 0 || t - k.t >= k.g) return raw; const b = sm(0, 1, (t - k.t) / k.g), q = camK(i - 1, t);
  return { p: q.p.lerp(raw.p, b), l: q.l.lerp(raw.l, b), f: lerp(q.f, raw.f, b) }; }
function camAt(t) { let i = 0; while (i < KF.length - 1 && KF[i + 1].t <= t) i++; return camK(i, t); }

function updateOverlays(t) {
  for (const it of OVS) {
    if (t < it.a - .01 || t > it.b + .25) { if (it.on) { it.d.style.opacity = 0; it.on = false; } continue; }
    const i = clamp((t - it.a) / .26), o = clamp((t - it.b) / .2);
    let s = it.o.slam ? lerp(2.3, 1, eIn(i)) : backOut(i); s *= 1 - o * .15;
    const op = Math.min(1, i * 4) * (1 - o); const [x, y] = it.pos();
    it.d.style.opacity = op; it.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${it.o.rot || 0}deg)`; it.on = true;
  }
}
const grain = document.getElementById("grain"), flash = document.getElementById("flash");
function sparks(t, hits) { SPARKS.forEach(s => s.visible = false);
  hits.forEach(([at, q]) => { const u = seg(t, at, at + .8); if (u <= 0 || u >= 1) return; SPARKS.forEach((s, i) => { const an = i / SPARKS.length * 6.28; s.visible = true; s.position.set(q.x + Math.cos(an) * u * .9, q.y + Math.sin(an) * u * .9, q.z + .3); s.scale.setScalar(1 - u); }); }); }
host.render = (t) => {
  if ((host.__n = (host.__n || 0) + 1) <= 3) for (const tx of TEX) tx.needsUpdate = true;
  updateWorld(t);
  const c = camAt(t); const drift = V(Math.sin(t * .37) * .015, Math.sin(t * .29 + 1) * .012, 0);
  camera.position.copy(c.l.clone().add(c.p.sub(c.l).multiplyScalar(typeof ZOOM === "undefined" ? 1 : ZOOM))).add(drift); camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l);
  scene.updateMatrixWorld(true);
  renderer.render(scene, camera);
  updateOverlays(t);
  let fl = 0; FLASHES.forEach(f => { if (t >= f[0] && t < f[0] + .4) fl = Math.max(fl, f[1] * (1 - (t - f[0]) / .4)); }); flash.style.opacity = fl;
  grain.style.transform = `translate(${Math.floor(hash(Math.floor(t * 12)) * 40) - 20}px,${Math.floor(hash(Math.floor(t * 12) + 3) * 40) - 20}px)`;
};
host.render(0); host.ready();
</script>
</body>
</html>
