// A shared password: a lock plate on a steel chain. Origin: bottom of the plate.
import { forwardRef } from "react";
import { P } from "../core/palette.js";
import { M, S } from "../core/materials.js";
import { Box, Torus } from "../core/shapes.jsx";
import { PI } from "../core/util.js";

export default forwardRef(function PasswordChain(props, ref) {
  return (
    <group ref={ref} {...props}>
      <group position-y={-.02}>
        <Box a={[.1, .08, .03, .015]} mat={S(P.steelDark)} position={[0, .06, 0]} />
        <Box a={[.012, .03, .004, .002]} mat={M(0x141414)} ol={false} position={[0, .055, .017]} />
        <Torus a={[.03, .01, 8, 14]} mat={S(P.steel)} position={[0, .13, 0]} />
        {[0, 1, 2, 3].map(i => <Torus key={i} a={[.025, .007, 8, 16]} mat={S(P.steel)} position={[0, .17 + i * .038, 0]} rotation-y={i % 2 ? PI / 2.6 : -PI / 12} />)}
      </group>
    </group>
  );
});
