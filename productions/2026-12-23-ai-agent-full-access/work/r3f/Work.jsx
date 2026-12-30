// First half: sandbox, shell, allowlist, database, network and firewall. Each outer
// group keeps the pivot the labels and pop-ins use; the model inside is from the library.
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Model } from "@toon3d/core/Model.jsx";
import { Ring } from "@toon3d/core/shapes.jsx";
import { flat, glass } from "@toon3d/core/materials.js";
import { PI, sm, seg, bump, lerp, pop, eIn, eOut, clamp, ctex, redraw } from "@toon3d/core/util.js";
import { useScene, useT, useAnchor } from "./stage.js";

export function Sandbox() {
  const { E } = useScene(), ref = useRef(), anchor = useAnchor("SANDBOX");
  useT(t => {
    const g = ref.current;
    g.visible = t > E.sofolder - .1; g.scale.setScalar(pop(t, E.sofolder - .05, .4));
    g.position.y = lerp(1.7, 1.07, eIn(clamp(seg(t, E.sofolder - .2, E.sofolder + .05))));
  });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[.5, 1.07, -.9]}>
      <Model name="GlassCase" position={[0, -.11, 0]} shadow={false} />
      <Model name="Folder" position={[0, -.108, 0]} />
    </group>
  );
}

/** The wrong tool: a laptop running a shell. */
export function Shell() {
  const { E } = useScene(), ref = useRef(), anchor = useAnchor("TERM");
  const ringMat = useMemo(() => flat(0xff5a5a, { transparent: true, opacity: 0 }), []);
  useT(t => {
    const a = E.write - .15, b = E.takeshell + 1.1, g = ref.current;
    g.visible = t > a - .05 && t < b + .35; g.scale.setScalar(pop(t, a) * (1 - sm(b, b + .3, t)));
    g.getObjectByName("cursor").visible = Math.sin(t * 6) > 0;
    ringMat.opacity = bump(t, E.wrongmove, E.deletes + 1.3, .25) * .8 * (.5 + .5 * Math.sin(t * 10));
  });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[.6, 1.0, -1.2]}>
      <Model name="Laptop" position={[0, -.068, 0]} />
      <Ring a={[.02, .028, 24]} mat={ringMat} ol={false} position={[0, -.045, 0]} rotation-x={-PI / 2} />
    </group>
  );
}

export function Allowlist() {
  const { E } = useScene(), ref = useRef(), anchor = useAnchor("ALLOW");
  useT(t => { const a = E.takeshell + 1.15; ref.current.visible = t > a - .05; ref.current.scale.setScalar(pop(t, a)); });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[.6, 1.16, -1.2]}>
      <Model name="Checklist" position={[0, -.218, 0]} />
    </group>
  );
}

/** The victim: a database rack that cracks red. */
export function Database() {
  const { E } = useScene(), ref = useRef(), ring = useRef(), anchor = useAnchor("DB");
  const wave = useMemo(() => glass(0xff5a5a, 0, { side: THREE.DoubleSide, depthWrite: true }), []);
  useT(t => {
    const g = ref.current;
    g.visible = t > E.wrongmove - .7; g.scale.setScalar(pop(t, E.wrongmove - .65));
    const u = sm(E.deletes, E.deletes + .3, t);
    g.getObjectByName("crack").material.opacity = u * (.5 + .4 * Math.sin(t * 14));
    wave.opacity = u * .7 * (.5 + .5 * Math.sin(t * 6));
    ring.current.scale.setScalar(1 + Math.sin(t * 3) * .1);
  });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[-1.0, 1.2, -1.15]}>
      <Model name="ServerRack" position={[0, -.27, -.02]} />
      <Ring ref={ring} a={[.02, .3, 32]} mat={wave} ol={false} position={[0, -.27, 0]} rotation-x={-PI / 2} />
    </group>
  );
}

export function Network() {
  const { E } = useScene(), ref = useRef(), map = useRef(), anchor = useAnchor("GLOBE");
  const dot = useMemo(() => ctex(32, 32, g => { g.fillStyle = "#4ff2ff"; g.beginPath(); g.arc(16, 16, 10, 0, 7); g.fill(); }), []);
  useT(t => {
    const g = ref.current, end = E.cutnetwork + 1.0, sphere = g.getObjectByName("sphere"), data = g.getObjectByName("data");
    map.current ??= sphere.material.map;
    g.visible = t > E.bigmistake - .15; g.scale.setScalar(pop(t, E.bigmistake - .1, .4)); g.rotation.y = t * .25;
    const shrink = sm(E.cutnetwork, E.cutnetwork + .5, t);
    sphere.scale.setScalar(lerp(1, .12, shrink));
    sphere.material.map = shrink > .5 ? dot : map.current;
    data.visible = t < end + .2; data.material.opacity = .7 * (1 - shrink);
    redraw(data.material.map, t > E.browseweb && t < end + .5 ? t * 2 : undefined);
  });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[0, 1.86, -1.3]}>
      <Model name="Globe" position={[0, -.16, 0]} />
    </group>
  );
}

export function Firewall() {
  const { E } = useScene(), ref = useRef(), anchor = useAnchor("GATE");
  useT(t => {
    const g = ref.current;
    g.visible = t > E.firewall - .15; g.scale.setScalar(pop(t, E.firewall - .1, .4));
    g.position.y = lerp(.6, 1.3, eOut(seg(t, E.firewall - .1, E.firewall + .3)));
  });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[.55, 1.3, -1.3]}>
      <Model name="BrickWall" position={[0, -.26, 0]} shadow={false} />
    </group>
  );
}
