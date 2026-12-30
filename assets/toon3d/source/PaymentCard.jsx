// Navy bank card with a gold chip, lying flat. Origin: middle of the underside.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, S, textured } from "../core/materials.js";
import { Box, Plane, Shadow } from "../core/shapes.jsx";
import { PI, ctex } from "../core/util.js";

export default forwardRef(function PaymentCard({ shadow = true, ...props }, ref) {
  const face = useMemo(() => textured(ctex(320, 200, g => {
    const fill = g.createLinearGradient(0, 0, 320, 200); fill.addColorStop(0, "#2b4a8c"); fill.addColorStop(1, "#182a52");
    g.fillStyle = fill; g.fillRect(0, 0, 320, 200);
    g.fillStyle = "#14161c"; g.fillRect(0, 18, 320, 34);
    g.fillStyle = "#e8b93e"; g.beginPath(); g.roundRect(28, 70, 54, 40, 8); g.fill();
    g.strokeStyle = "#9c7a22"; g.lineWidth = 3; for (const y of [83, 97]) { g.beginPath(); g.moveTo(28, y); g.lineTo(82, y); g.stroke(); }
    g.fillStyle = "#eef1f6"; g.font = "700 30px monospace"; g.fillText("**** **** 4210", 28, 150);
    g.fillStyle = "#eb001b"; g.beginPath(); g.arc(252, 172, 18, 0, 7); g.fill(); g.fillStyle = "rgba(247,158,27,.9)"; g.beginPath(); g.arc(278, 172, 18, 0, 7); g.fill();
  })), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.2} d={.14} />}
      <Box a={[.16, .01, .1, .012]} mat={S(P.navy)} position={[0, .005, 0]} />
      <Plane a={[.153, .095]} mat={face} ol={false} position={[0, .0103, 0]} rotation-x={-PI / 2} />
    </group>
  );
});
