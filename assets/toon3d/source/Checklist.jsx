// A checklist on a stand, one tick per item. Origin: middle of the foot.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, S } from "../core/materials.js";
import { Box, Plane, Shadow } from "../core/shapes.jsx";
import { live } from "../core/live.js";

export default forwardRef(function Checklist({ items = 5, shadow = true, ...props }, ref) {
  const list = useMemo(() => live("checklist", { items }), [items]);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.24} d={.16} />}
      <group position-y={.218}>
        <Box a={[.22, .3, .02, .01]} mat={S(P.charcoal)} />
        <Plane a={[.2, .28]} mat={list} ol={false} position={[0, 0, .012]} />
        <Box a={[.03, .06, .02, .004]} mat={S(P.steelDark)} position={[0, -.175, -.004]} />
        <Box a={[.13, .016, .08, .005]} mat={S(P.steelDark)} position={[0, -.21, 0]} />
      </group>
    </group>
  );
});
