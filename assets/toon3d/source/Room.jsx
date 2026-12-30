// A plain dark room: floor disc, back wall and side walls, so props stand out.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, textured } from "../core/materials.js";
import { Box, Circle, Ring } from "../core/shapes.jsx";
import { PI, ctex, hash } from "../core/util.js";

export default forwardRef(function Room(props, ref) {
  const floor = useMemo(() => textured(ctex(512, 512, (g, w, h) => {
    g.fillStyle = "#2b2c31"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#40424a"; g.lineWidth = 3;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
    g.fillStyle = "#6d7079"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((hash(i) * 7) % 1 * w, (hash(i + 50) * 11) % 1 * h, 4, 0, 7); g.fill(); }
  }, [3, 3])), []);
  return (
    <group ref={ref} {...props}>
      <Circle a={[3, 48]} mat={floor} ol={false} rotation-x={-PI / 2} />
      <Ring a={[2.9, 3.0, 48]} mat={M(0x54565e)} ol={false} position={[0, .004, 0]} rotation-x={-PI / 2} />
      <Box a={[6.4, 3.2, .12, .04]} mat={M(P.wallBack)} position={[0, 1.6, -2.86]} />
      {[-2.9, 2.9].map(x => <Box key={x} a={[.12, 3.2, 3.0, .04]} mat={M(P.wall)} position={[x, 1.6, -1.4]} />)}
    </group>
  );
});
