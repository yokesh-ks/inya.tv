// The building blocks: an outlined mesh, the shapes built on it, a contact shadow
// and the neutral light set.
import { createContext, forwardRef, useContext, useMemo } from "react";
import * as THREE from "three";
import { onorm, outlineMaterial, shadowTexture, textured } from "./materials.js";
import { PI, V, clamp } from "./util.js";

const Outlines = createContext(null);

/** Wrap every library model in this. `res` is the render size in pixels. */
export function ToonScene({ res, children }) {
  const value = useMemo(() => ({ thick: outlineMaterial(...res, 3), thin: outlineMaterial(...res, 1.8) }), [res[0], res[1]]);
  return <Outlines.Provider value={value}>{children}</Outlines.Provider>;
}

export const useOutlines = () => useContext(Outlines);
/** The outline material for a geometry: thinner on small parts. */
export function edgeFor(geo, outlines) {
  onorm(geo);
  geo.computeBoundingSphere();
  return geo.boundingSphere.radius < .045 ? outlines.thin : outlines.thick;
}

export const Part = forwardRef(function Part({ geo, mat, ol = true, children, ...props }, ref) {
  const outline = useContext(Outlines);
  const edge = ol && outline ? edgeFor(geo, outline) : null;
  return (
    <mesh ref={ref} geometry={geo} material={mat} userData={{ ol }} {...props}>
      {edge && <mesh geometry={geo} material={edge} />}
      {children}
    </mesh>
  );
});

export function rbox(w, h, d, r = .04) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new THREE.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, v = V(0, 0, 0);
  const row = (a, size) => Math.abs(a) < size / 2 - 1e-6 ? Math.sign(a) * (size / 2 - r) : a;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); v.set(row(v.x, w), row(v.y, h), row(v.z, d));
    const c = V(clamp(v.x, r - w / 2, w / 2 - r), clamp(v.y, r - h / 2, h / 2 - r), clamp(v.z, r - d / 2, d / 2 - r));
    const n = v.clone().sub(c); if (n.lengthSq() > 1e-12) n.setLength(r);
    p.setXYZ(i, c.x + n.x, c.y + n.y, c.z + n.z);
  }
  g.computeVertexNormals(); return g;
}
/** A flat shape from [x, y] points with rounded corners and a little thickness. */
function plateGeometry(points, depth, radius = .03) {
  const s = new THREE.Shape(), n = points.length, pt = i => new THREE.Vector2(...points[(i + n) % n]);
  for (let i = 0; i < n; i++) {
    const c = pt(i), towards = o => c.clone().add(o.sub(c).setLength(Math.min(radius, c.distanceTo(pt(i + 1)) / 2, c.distanceTo(pt(i - 1)) / 2)));
    const a = towards(pt(i - 1)), b = towards(pt(i + 1));
    i ? s.lineTo(a.x, a.y) : s.moveTo(a.x, a.y);
    s.quadraticCurveTo(c.x, c.y, b.x, b.y);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelThickness: .006, bevelSize: .006, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  return g;
}

const shape = make => forwardRef(function Shape({ a, ...props }, ref) {
  const geo = useMemo(() => make(a), [JSON.stringify(a)]);
  return <Part ref={ref} geo={geo} {...props} />;
});

/** a = [width, height, depth, corner radius] */
export const Box = shape(([w, h, d, r = 0]) => r ? rbox(w, h, d, r) : new THREE.BoxGeometry(w, h, d));
export const Ball = shape(args => new THREE.SphereGeometry(...args));
export const Cyl = shape(args => new THREE.CylinderGeometry(...args));
export const Torus = shape(args => new THREE.TorusGeometry(...args));
export const Capsule = shape(args => new THREE.CapsuleGeometry(...args));
export const Plane = shape(args => new THREE.PlaneGeometry(...args));
export const Circle = shape(args => new THREE.CircleGeometry(...args));
export const Ring = shape(args => new THREE.RingGeometry(...args));
export const Plate = shape(([points, depth, radius]) => plateGeometry(points, depth, radius));

/** A contact shadow on the surface a model stands on. */
export function Shadow({ w, d = w, y = .0015 }) {
  const mat = useMemo(() => textured(shadowTexture(), { transparent: true, depthWrite: false }), []);
  return <Plane a={[w, d]} mat={mat} ol={false} position={[0, y, 0]} rotation-x={-PI / 2} userData={{ ol: false, shadow: true }} />;
}

/** Neutral white light, so colours look as they are. Refs let a video dim it. */
export const Lights = forwardRef(function Lights(_, ref) {
  return (
    <group ref={ref}>
      <hemisphereLight name="hemi" args={[0xffffff, 0x4a443e, 1.5]} />
      <directionalLight name="key" args={[0xfff8ee, 1.7]} position={[-3, 6, 4]} />
    </group>
  );
});
