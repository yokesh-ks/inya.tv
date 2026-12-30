// Cream envelope lying flat. Origin: middle of the underside. Named part: "flap"
// (rotate about x to open).
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { P } from "../core/palette.js";
import { M, textured } from "../core/materials.js";
import { Box, Plane } from "../core/shapes.jsx";
import { PI, ctex } from "../core/util.js";

export default forwardRef(function Envelope({ open = 0, ...props }, ref) {
  const m = useMemo(() => ({
    flap: new THREE.ExtrudeGeometry(new THREE.Shape([[-.079, 0], [.079, 0], [0, -.062]].map(p => new THREE.Vector2(...p))), { depth: .002, bevelEnabled: false }).rotateX(-PI / 2),
    front: textured(ctex(320, 220, g => {
      g.fillStyle = "#f4ead0"; g.fillRect(0, 0, 320, 220);
      g.strokeStyle = "#b9a878"; g.lineWidth = 4; g.beginPath(); g.moveTo(4, 216); g.lineTo(160, 112); g.lineTo(316, 216); g.stroke();
      g.fillStyle = "#d24a3f"; g.beginPath(); g.arc(160, 112, 17, 0, 7); g.fill();
    })),
  }), []);
  return (
    <group ref={ref} {...props}>
      <Box a={[.16, .01, .11, .004]} mat={M(P.cream)} position={[0, .005, 0]} />
      <Plane a={[.156, .106]} mat={m.front} ol={false} position={[0, .0103, 0]} rotation-x={-PI / 2} />
      <mesh name="flap" geometry={m.flap} material={M(P.creamDark)} position={[0, .012, -.052]} rotation-x={-open} />
    </group>
  );
});
