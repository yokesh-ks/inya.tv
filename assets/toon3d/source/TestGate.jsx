// A walk-through test gate with a signal lamp on top. Origin: on the floor, in the middle.
// Named part: "lamp" (set its material colour: grey, red, green, amber).
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { S, flat, textured } from "../core/materials.js";
import { Box, Ball, Cyl, Plane, Shadow } from "../core/shapes.jsx";
import { PI, ctex } from "../core/util.js";

export default forwardRef(function TestGate({ shadow = true, ...props }, ref) {
  const m = useMemo(() => ({
    lamp: flat(0x8b8fa0),
    sign: textured(ctex(384, 128, g => {
      g.fillStyle = "#2e3440"; g.fillRect(0, 0, 384, 128); g.fillStyle = "#ffffff"; g.font = "900 100px Arial";
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TEST", 192, 70);
    })),
  }), []);
  return (
    <group ref={ref} {...props}>
      {[-.52, .52].map(x => (
        <group key={x} position-x={x}>
          {shadow && <Shadow w={.4} />}
          <Box a={[.22, .06, .22, .02]} mat={S(P.steelDark)} position={[0, .03, 0]} />
          <Box a={[.13, 1.52, .13, .035]} mat={S(P.steel)} position={[0, .8, 0]} />
        </group>
      ))}
      <Box a={[1.24, .24, .2, .05]} mat={S(P.charcoal)} position={[0, 1.6, 0]} />
      <Plane a={[.6, .2]} mat={m.sign} ol={false} position={[0, 1.6, .102]} />
      <Plane a={[.6, .2]} mat={m.sign} ol={false} position={[0, 1.6, -.102]} rotation-y={PI} />
      <Cyl a={[.09, .12, .1, 32]} mat={S(P.steelDark)} position={[0, 1.76, 0]} />
      <Ball name="lamp" a={[.16, 40, 28]} mat={m.lamp} position={[0, 1.92, 0]} />
    </group>
  );
});
