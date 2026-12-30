// Clear sandbox case. Origin: middle of the base.
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { glass } from "../core/materials.js";
import { Box, Shadow } from "../core/shapes.jsx";

export default forwardRef(function GlassCase({ size = [.24, .26, .22], shadow = true, ...props }, ref) {
  const [w, h, d] = size;
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), [w, h, d]);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={w * 1.4} d={d * 1.4} />}
      <Box a={[w, h, d, .01]} mat={glass(0xdcecf4, .18)} ol={false} position={[0, h / 2, 0]} />
      <lineSegments geometry={edges} position-y={h / 2}><lineBasicMaterial color={0xd5f0ff} /></lineSegments>
    </group>
  );
});
