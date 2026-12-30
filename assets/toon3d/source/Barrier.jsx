// A car-park style stop barrier. Origin: bottom of the post.
// Named part: "boom" (rotation.z: 0 is down, about 1.35 is raised).
import { forwardRef } from "react";
import { P } from "../core/palette.js";
import { S, flat } from "../core/materials.js";
import { Box, Ball, Cyl, Shadow } from "../core/shapes.jsx";
import { PI } from "../core/util.js";

export default forwardRef(function Barrier({ shadow = true, ...props }, ref) {
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.6} />}
      <Box a={[.34, .06, .34, .02]} mat={S(P.steelDark)} position={[0, .03, 0]} />
      <Box a={[.2, .9, .2, .05]} mat={S(P.charcoal)} position={[0, .47, 0]} />
      <Ball a={[.06, 32, 20]} mat={flat(P.amber)} position={[0, .97, 0]} />
      <group name="boom" position={[0, .82, .02]}>
        <Cyl a={[.08, .08, .26, 32]} mat={S(P.steel)} rotation-x={PI / 2} />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <Box key={i} a={[.195, .11, .11, .02]} mat={S(i % 2 ? 0xf4f2ec : P.wrong)} position={[.12 + i * .19, 0, .09]} />
        ))}
      </group>
    </group>
  );
});
