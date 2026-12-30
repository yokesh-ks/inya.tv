// Kraft paper bag with a loaf and greens. Origin: middle of the base.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, painted, grain } from "../core/materials.js";
import { Box, Ball, Capsule, Torus, Shadow } from "../core/shapes.jsx";
import { PI } from "../core/util.js";

export default forwardRef(function GroceryBag({ shadow = true, ...props }, ref) {
  const kraft = useMemo(() => painted(grain(P.kraft, .08, 3)), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.16} d={.12} />}
      <group position-y={.06}>
        <Box a={[.09, .12, .06, .012]} mat={kraft} />
        <Box a={[.093, .012, .063, .004]} mat={M(P.kraftDark)} ol={false} position={[0, .052, 0]} />
        {[-.026, .026].map(z => <Torus key={z} a={[.022, .004, 8, 24, PI]} mat={M(P.kraftDark)} position={[0, .06, z]} />)}
        <Capsule a={[.018, .06, 8, 20]} mat={M(P.bread)} position={[-.018, .075, 0]} rotation-z={.25} />
        {[[.022, .07, 0, .024], [.033, .085, -.008, .016], [.012, .088, .01, .015]].map(([x, y, z, r]) => (
          <Ball key={x} a={[r, 18, 13]} mat={M(P.leaf)} position={[x, y, z]} />
        ))}
      </group>
    </group>
  );
});
