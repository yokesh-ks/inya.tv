// A glowing amber orb of stored memory. Origin: bottom of the orb. Named parts:
// "orb" (material colour and opacity), "words" (redraw its map with 0..1 to fade them).
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { flat, S } from "../core/materials.js";
import { Ball, Torus, Plane } from "../core/shapes.jsx";
import { live } from "../core/live.js";

export default forwardRef(function MemoryOrb(props, ref) {
  const { orb, words } = useMemo(() => {
    return { orb: flat(P.amber, { transparent: true, opacity: .9 }), words: live("memoryWords", {}, { transparent: true, opacity: .9 }) };
  }, []);
  return (
    <group ref={ref} {...props}>
      <group position-y={.1}>
        <Ball name="orb" a={[.1, 48, 32]} mat={orb} ol={false} />
        <Torus a={[.135, .006, 10, 64]} mat={S(P.gold)} ol={false} rotation-x={1.25} />
        <Plane name="words" a={[.14, .14]} mat={words} ol={false} position={[0, 0, .102]} />
      </group>
    </group>
  );
});
