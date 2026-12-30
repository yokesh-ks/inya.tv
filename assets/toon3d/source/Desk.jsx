// Wooden desk, 2.86 wide with its top at y .93. Origin: on the floor under the middle.
// `logo` is a loaded image shown on a dark panel on the front.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, painted, wood, textured } from "../core/materials.js";
import { Box, Plane, Shadow } from "../core/shapes.jsx";
import { ctex } from "../core/util.js";

export default forwardRef(function Desk({ logo, shadow = true, ...props }, ref) {
  const body = useMemo(() => painted(wood(P.wood, [2, 1])), []), top = useMemo(() => painted(wood(P.woodTop, [2, 1]), {}, true), []);
  const brand = useMemo(() => logo && textured(ctex(1540, 420, g => g.drawImage(logo, 0, 0, 1540, 420)), { transparent: true, toneMapped: false }), [logo]);
  if (brand) brand.userData.live = "logo";
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={3.5} d={1.3} y={.006} />}
      <Box a={[2.8, .78, .7, .03]} mat={body} position={[0, .45, 0]} />
      <Box a={[2.86, .06, .76, .02]} mat={top} position={[0, .9, 0]} />
      {[-1, 0, 1].map(i => <Box key={i} a={[.02, .5, .712]} mat={M(0x6b4527)} ol={false} position={[i * .95, .5, 0]} />)}
      {brand && (
        <group>
          <Box a={[1.34, .44, .012, .02]} mat={M(0x1b1c21)} position={[0, .6, .358]} />
          <Plane a={[1.1, .3]} mat={brand} ol={false} position={[0, .6, .367]} />
        </group>
      )}
    </group>
  );
});
