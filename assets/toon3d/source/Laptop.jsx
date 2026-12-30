// Silver laptop with a terminal on screen. Origin: middle of the base.
// Named part: "cursor" (blink it).
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, S, flat } from "../core/materials.js";
import { Box, Plane, Shadow } from "../core/shapes.jsx";
import { live } from "../core/live.js";

export default forwardRef(function Laptop({ lines = ["$ run_task()", "> ok"], shadow = true, ...props }, ref) {
  const screen = useMemo(() => live("screen", { lines }), [lines.join()]);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.4} d={.3} />}
      <group position-y={.068}>
        <Box a={[.3, .016, .2, .006]} mat={S(P.aluminium)} position={[0, -.06, .02]} />
        <Box a={[.282, .002, .112]} mat={M(P.aluminiumDark)} ol={false} position={[0, -.0515, -.0075]} />
        {[0, 1, 2, 3].map(r => Array.from({ length: 11 }, (_, c) => (
          <Box key={r + "-" + c} a={[.02, .006, .018, .002]} mat={M(P.keyBlack)} ol={false} position={[-.125 + c * .025, -.05, -.045 + r * .025]} />
        )))}
        <Box a={[.09, .002, .045]} mat={M(P.aluminiumDark)} ol={false} position={[0, -.051, .085]} />
        <group position={[0, -.052, -.08]} rotation-x={-.16}>
          <Box a={[.3, .2, .012, .005]} mat={S(P.aluminium)} position={[0, .1, -.006]} />
          <Box a={[.286, .188, .002]} mat={M(P.keyBlack)} ol={false} position={[0, .101, .0012]} />
          <Plane a={[.272, .174]} mat={screen} ol={false} position={[0, .102, .003]} />
          <Plane name="cursor" a={[.014, .02]} mat={flat(0x7ee787)} ol={false} position={[.05, .075, .005]} />
        </group>
      </group>
    </group>
  );
});
