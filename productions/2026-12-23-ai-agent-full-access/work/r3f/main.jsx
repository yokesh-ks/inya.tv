// HyperFrames seeks the GSAP timeline, which calls host.render(t). React Three Fiber
// runs with frameloop="never", so a frame is drawn only when that happens.
import { useLayoutEffect, useMemo, useRef } from "react";
import { createRoot, extend, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { TEX, V, clamp, lerp, seg, sm, hash, PI } from "@toon3d/core/util.js";
import { ToonScene, Lights as ToonLights } from "@toon3d/core/shapes.jsx";
import { loadModels } from "@toon3d/core/Model.jsx";
import { Ctx, useT, useScene } from "./stage.js";
import { Stage, Board } from "./Set.jsx";
import { Agent } from "./Agent.jsx";
import { Sandbox, Shell, Allowlist, Database, Network, Firewall } from "./Work.jsx";
import { Spending, Memory, Credential, TokenVault, Phishing } from "./Trust.jsx";
import { makeCamera } from "./camera.js";
import { makeOverlays } from "./overlays.js";
import logoUrl from "./logo.svg";

extend(THREE);

/** Neutral light, so colours stay true; dimmed for the time skips. */
function Lights() {
  const { E, anchors } = useScene(), rig = useRef(), amber = useRef();
  const scene = useThree(s => s.scene), gl = useThree(s => s.gl);
  useT(t => {
    const night = Math.max(
      t > E.overnight - .05 && t < E.actjudg - .3 ? .5 - .5 * Math.cos(seg(t, E.overnight - .05, E.overnight + .8) * PI * 4) : 0,
      t > E.weektwo - .05 && t < E.opensemail - .1 ? .4 : 0);
    rig.current.getObjectByName("hemi").intensity = lerp(1.5, .75, night);
    rig.current.getObjectByName("key").intensity = lerp(1.7, .8, night);
    scene.fog.color.set(0x141518).multiplyScalar(lerp(1, .5, night));
    gl.setClearColor(scene.fog.color);
    amber.current.intensity = anchors.glitch ? 1.6 : 0;
  });
  return (
    <>
      <fog attach="fog" args={[0x141518, 6, 16]} />
      <ToonLights ref={rig} />
      <pointLight ref={amber} args={[0xffb15a, 0, 7, 2]} position={[.4, 1.8, -1]} />
    </>
  );
}

/** Runs last: moves the camera, draws the frame, then places the DOM overlays. */
function Director({ onReady }) {
  const { E, anchors } = useScene();
  const { camera, gl, scene } = useThree();
  const rig = useMemo(() => ({
    at: makeCamera(E),
    overlays: makeOverlays(E, camera, anchors),
    flashes: [[E.rewrites, .3], [E.wrongmove, .35], [E.bigmistake, .4], [E.installsit, .5], [E.until, .3], [E.wipemem + .15, .45], [E.onecred, .35]],
    grain: document.getElementById("grain"), flash: document.getElementById("flash"), endcard: document.getElementById("endcard"), outro: document.getElementById("outro"),
  }), []);
  useT(t => {
    const c = rig.at(t);
    camera.position.copy(c.p).add(V(Math.sin(t * .37) * .012, Math.sin(t * .29 + 1) * .01, 0));
    camera.fov = c.f; camera.updateProjectionMatrix(); camera.lookAt(c.l);
    scene.updateMatrixWorld(true);
    gl.render(scene, camera);
    rig.overlays(t);
    let f = 0; rig.flashes.forEach(([a, k]) => { if (t >= a && t < a + .4) f = Math.max(f, k * (1 - (t - a) / .4)); });
    rig.flash.style.opacity = f;
    const outro = sm(E.outro, E.outro + .4, t);
    rig.endcard.style.opacity = sm(E.thatsleast, E.thatsleast + .7, t) * (1 - outro);
    rig.outro.style.opacity = outro;
    const n = Math.floor(t * 12);
    rig.grain.style.transform = `translate(${Math.floor(hash(n) * 40) - 20}px,${Math.floor(hash(n + 3) * 40) - 20}px)`;
  }, 2);
  // the last child, so every prop has mounted and subscribed by now
  useLayoutEffect(onReady, []);
  return null;
}

async function start() {
  const host = window.__scene, { RW, RH } = host, canvas = document.getElementById("world");
  const logo = new Image(); logo.src = logoUrl; await logo.decode();
  await loadModels();

  const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, .02, 100);
  camera.manual = true;
  const root = createRoot(canvas);
  await root.configure({
    frameloop: "never", flat: true, dpr: 1, camera,
    size: { width: RW, height: RH, top: 0, left: 0 },
    gl: { antialias: false, preserveDrawingBuffer: true },
  });

  const clock = { t: 0 };
  const scene = { E: host.D.E, clock, anchors: {} };
  let store;
  await new Promise(ready => {
    store = root.render(
      <Ctx.Provider value={scene}>
        <ToonScene res={[RW, RH]}>
          <Lights />
          <Stage logo={logo} />
          <Board />
          <Agent />
          <Sandbox />
          <Shell />
          <Allowlist />
          <Database />
          <Network />
          <Firewall />
          <Spending />
          <Memory />
          <Credential />
          <TokenVault />
          <Phishing />
          <Director onReady={ready} />
        </ToonScene>
      </Ctx.Provider>,
    );
  });
  canvas.style.width = "1080px"; canvas.style.height = "1920px";

  let frames = 0;
  host.render = t => {
    clock.t = t;
    if (frames++ < 3) for (const tx of TEX) tx.needsUpdate = true;
    store.getState().advance(t);
  };
  host.render(0);
  host.ready();
}

start();
