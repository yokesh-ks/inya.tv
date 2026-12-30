// A firewall: eight courses of red brick. Origin: middle of the base.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, painted, grain } from "../core/materials.js";
import { Box, Shadow } from "../core/shapes.jsx";

export default forwardRef(function BrickWall({ shadow = true, ...props }, ref) {
  const bricks = useMemo(() => P.brick.map(c => painted(grain(c, .14))), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.56} d={.18} />}
      <group position-y={.26}>
        <Box a={[.45, .52, .034, .004]} mat={M(P.mortar)} />
        {Array.from({ length: 8 }, (_, r) => {
          // every other course is shifted by half a brick
          const edges = r % 2 ? [-.225, -.1688, -.0563, .0563, .1688, .225] : [-.225, -.1125, 0, .1125, .225];
          return edges.slice(1).map((right, i) => (
            <Box key={r + "-" + i} a={[right - edges[i] - .008, .057, .05, .006]} mat={bricks[(r * 2 + i) % 3]} position={[(edges[i] + right) / 2, -.2275 + r * .065, 0]} />
          ));
        })}
      </group>
    </group>
  );
});
