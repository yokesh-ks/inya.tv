"""Write a one-page preview of the prop kit: python3 demo.py out.html, then open it in a browser."""
import pathlib
import sys

import props

NAMES = ["table_medium_long", "chair_A", "cabinet_small", "shelf_B_small_decorated", "lamp_table", "book_set"]

PAGE = r"""<!doctype html><meta charset="utf-8">
<style>body{margin:0;background:#232a3a}canvas{display:block;margin:auto;height:100vh!important;width:auto!important}
pre{position:fixed;top:0;left:0;margin:0;color:#fff;font:16px monospace}</style>
<pre id="log"></pre>
<script>addEventListener("unhandledrejection", e => document.getElementById("log").textContent += e.reason + "\n");
addEventListener("error", e => document.getElementById("log").textContent += (e.message || "load failed") + "\n", true);</script>
<script type="module">
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.184.0/+esm";
__PROPS__
const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, .1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7f70, 1.3));
const key = new THREE.DirectionalLight(0xfff1dc, 1.7); key.position.set(4, 8, 5); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = .03;
Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); scene.add(key);
const gradientMap = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat);
gradientMap.minFilter = gradientMap.magFilter = THREE.NearestFilter; gradientMap.needsUpdate = true;
const flat = color => new THREE.MeshToonMaterial({ color, gradientMap });

// screen-space outlines, the same method as the engine's addOutlines()
const OL = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { res: { value: new THREE.Vector2(W, H) } },
  vertexShader: `attribute vec3 onorm; uniform vec2 res; void main(){ vec4 c = projectionMatrix*modelViewMatrix*vec4(position,1.);
    vec2 d = (projectionMatrix*vec4(normalize(normalMatrix*onorm),0.)).xy; float l = length(d); d = l>1e-5 ? d/l : vec2(0.);
    c.xy += d*4./res*2.*c.w; gl_Position = c; }`,
  fragmentShader: `void main(){ gl_FragColor = vec4(.07,.063,.1,1.); }` });
function addOutlines() {
  const list = []; scene.traverse(o => { if (o.isMesh && o.userData.ol) list.push(o); });
  for (const m of list) {
    const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, map = new Map();
    const k = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join();
    for (let i = 0; i < p.count; i++) { const a = map.get(k(i)) || new THREE.Vector3(); a.add(new THREE.Vector3().fromBufferAttribute(n, i)); map.set(k(i), a); }
    const arr = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) map.get(k(i)).clone().normalize().toArray(arr, i * 3);
    g.setAttribute("onorm", new THREE.BufferAttribute(arr, 3)); m.add(new THREE.Mesh(g, OL));
  }
}

const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), flat(0xe9e4d8)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const prop = createProps({ gradientMap, parent: scene });
const desk = await prop("table_medium_long"), D = desk.userData.size;
const lamp = await prop("lamp_table", { x: -D.x * .3, y: D.y, z: -D.z * .12 });
const books = await prop("book_set", { x: D.x * .24, y: D.y, z: -D.z * .12, ry: -.25 });
const chair = await prop("chair_A", { x: .25, z: D.z * .5 + .35, ry: Math.PI + .3 });
const wallZ = -D.z * .5 - 1.2;
const wall = new THREE.Mesh(new THREE.BoxGeometry(40, 30, .2), flat(0xcfe3ee)); wall.position.set(0, 15, wallZ - .1); wall.receiveShadow = true; scene.add(wall);
const cabinet = await prop("cabinet_small");
cabinet.position.set(-(D.x + cabinet.userData.size.x) / 2 - .15, 0, wallZ + cabinet.userData.size.z / 2);
const shelf = await prop("shelf_B_small_decorated", { x: D.x * .24, y: D.y + 1.1 });
shelf.position.z = wallZ + shelf.userData.size.z / 2;

// move the camera back until every prop fits inside the frame
const all = new THREE.Box3(); [desk, lamp, books, chair, cabinet, shelf].forEach(o => all.expandByObject(o));
const mid = all.getCenter(new THREE.Vector3()), dir = new THREE.Vector3(.4, .42, 1).normalize();
const corners = [0, 1, 2, 3, 4, 5, 6, 7].map(i => new THREE.Vector3(i & 1 ? all.max.x : all.min.x, i & 2 ? all.max.y : all.min.y, i & 4 ? all.max.z : all.min.z));
for (let d = 4; d < 60; d += .25) {
  camera.position.copy(mid).addScaledVector(dir, d); camera.lookAt(mid); camera.updateMatrixWorld();
  if (corners.every(v => { const q = v.clone().project(camera); return Math.abs(q.x) < .9 && Math.abs(q.y) < .8; })) break;
}
addOutlines();
renderer.render(scene, camera);
</script>"""

out = pathlib.Path(sys.argv[1])
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(PAGE.replace("__PROPS__", props.script(NAMES)))
print(out)
