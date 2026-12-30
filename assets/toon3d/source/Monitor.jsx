// A large monitor on an aluminium stand. Origin: on the floor under the middle of the foot.
// Named part: "screen" (redraw its map with "code", "ok|TEXT", "bad|TEXT" or "info|TEXT").
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, S } from "../core/materials.js";
import { Box, Cyl, Plane, Shadow } from "../core/shapes.jsx";
import { live } from "../core/live.js";

export default forwardRef(function Monitor({ shadow = true, ...props }, ref) {
  const screen = useMemo(() => live("monitor"), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={1.3} />}
      <Cyl a={[.34, .4, .07, 48]} mat={S(P.aluminiumDark)} position={[0, .04, 0]} />
      <Box a={[.14, .56, .07, .03]} mat={S(P.aluminium)} position={[0, .34, -.04]} />
      <group position-y={.95}>
        <Box a={[1.17, .8, .08, .035]} mat={S(P.charcoalDark)} />
        <Box a={[1.17, .07, .09, .025]} mat={S(P.aluminium)} position={[0, -.385, 0]} />
        <Plane name="screen" a={[1.07, .69]} mat={screen} ol={false} position={[0, .012, .043]} />
        <Box a={[.5, .34, .04, .02]} mat={M(P.charcoal)} position={[0, -.04, -.055]} />
      </group>
    </group>
  );
});
