// Six-unit server rack with vents, lights and handles. Origin: middle of the base.
// `cracked` is for stills; a video animates the "crack" mesh's opacity instead.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, S, flat, glass, painted, grain } from "../core/materials.js";
import { Box, Ball, Plane, Shadow } from "../core/shapes.jsx";

export default forwardRef(function ServerRack({ cracked = false, shadow = true, ...props }, ref) {
  const shell = useMemo(() => painted(grain("#44464c", .08, 30), {}, true), []);
  const face = useMemo(() => painted(grain("#2b2d32", .08, 30), {}, true), []);
  const crack = useMemo(() => glass(0xff4b45, cracked ? .55 : 0), [cracked]);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.36} d={.3} />}
      <group scale={.42}>
        <Box a={[.55, 1.2, .45, .012]} mat={shell} position={[0, .6, 0]} />
        {[0, 1, 2, 3, 4, 5].map(i => {
          const y = .13 + i * .185;
          return (
            <group key={i}>
              <Box a={[.49, .16, .02, .005]} mat={face} position={[0, y, .228]} />
              {Array.from({ length: 14 }, (_, s) => <Box key={s} a={[.011, .1, .004, .002]} mat={M(0x0b0c0e)} ol={false} position={[-.19 + s * .019, y, .24]} />)}
              <Ball a={[.009, 10, 8]} mat={flat(0x46ff7a)} ol={false} position={[.13, y - .04, .241]} />
              <Ball a={[.009, 10, 8]} mat={flat(i % 3 ? 0x46ff7a : P.amber)} ol={false} position={[.165, y - .04, .241]} />
              <Box a={[.014, .09, .02, .005]} mat={S(P.rail)} ol={false} position={[.222, y, .245]} />
            </group>
          );
        })}
      </group>
      <Plane name="crack" a={[.2, .46]} mat={crack} ol={false} position={[0, .25, .106]} />
    </group>
  );
});
