// A power-station style cooling tower standing in a water basin. Origin: on the ground, in the middle.
// Named part: "water" (the basin water; set its material colour).
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { S, flat } from "../core/materials.js";
import { Box, Cyl, Torus, Part, Shadow } from "../core/shapes.jsx";
import { PI } from "../core/util.js";

export default forwardRef(function CoolingTower({ shadow = true, ...props }, ref) {
  const geo = useMemo(() => new THREE.LatheGeometry(
    [[.62, .26], [.52, .48], [.43, .72], [.39, 1.05], [.41, 1.3], [.49, 1.65]].map(([r, y]) => new THREE.Vector2(r, y)), 56), []);
  const water = useMemo(() => flat(0x55c3f2).clone(), []);
  const concrete = S(0xd8d5cd, { side: THREE.DoubleSide }), base = S(0xa9a69e);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={2} />}
      <Cyl a={[.8, .83, .14, 56]} mat={base} position={[0, .07, 0]} />
      <Cyl name="water" a={[.72, .72, .03, 56]} mat={water} ol={false} position={[0, .15, 0]} />
      <Part geo={geo} mat={concrete} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = i / 10 * PI * 2;
        return <Box key={i} a={[.06, .2, .06, .02]} mat={base} position={[Math.cos(a) * .6, .2, Math.sin(a) * .6]} rotation-z={Math.cos(a) * .25} rotation-x={-Math.sin(a) * .25} />;
      })}
      <Torus a={[.49, .035, 10, 56]} mat={S(0x8c8980)} position={[0, 1.65, 0]} rotation-x={PI / 2} />
      {[1.42, 1.5].map(y => <Torus key={y} a={[y > 1.45 ? .455 : .44, .018, 8, 56]} mat={S(0xc4574a)} position={[0, y, 0]} rotation-x={PI / 2} />)}
    </group>
  );
});
