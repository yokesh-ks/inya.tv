// Brass padlock with a steel shackle. Origin: middle of the base.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, S, painted, grain } from "../core/materials.js";
import { Box, Cyl, Torus, Shadow } from "../core/shapes.jsx";
import { PI } from "../core/util.js";

export default forwardRef(function Padlock({ shadow = true, ...props }, ref) {
  const brass = useMemo(() => painted(grain("#d9a933", .05, 30), {}, true), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.22} d={.11} />}
      <group scale={.45}>
        <Box a={[.34, .27, .12, .035]} mat={brass} position={[0, .135, 0]} />
        <Torus a={[.105, .028, 20, 48, PI]} mat={S(P.steel)} position={[0, .345, 0]} />
        {[-1, 1].map(s => <Cyl key={s} a={[.028, .028, .09, 24]} mat={S(P.steel)} position={[s * .105, .3, 0]} />)}
        <Cyl a={[.033, .033, .006, 24]} mat={S(P.steel)} position={[0, .15, .061]} rotation-x={PI / 2} />
        <Box a={[.011, .04, .004, .002]} mat={M(0x141414)} ol={false} position={[0, .145, .066]} />
        {[.04, .07].map(y => <Box key={y} a={[.3, .006, .004, .002]} mat={M(P.brassDark)} ol={false} position={[0, y, .061]} />)}
      </group>
    </group>
  );
});
