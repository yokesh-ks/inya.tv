// A wooden checking booth with a red roof. Origin: on the floor, under the front middle.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { S, M, painted, wood, textured } from "../core/materials.js";
import { Box, Plane, Shadow } from "../core/shapes.jsx";
import { ctex } from "../core/util.js";

export default forwardRef(function CheckerBooth({ shadow = true, ...props }, ref) {
  const m = useMemo(() => ({
    wall: painted(wood(P.woodTop, [1, 2])), trim: painted(wood(P.wood)),
    sign: textured(ctex(512, 130, g => {
      g.fillStyle = "#1d2330"; g.fillRect(0, 0, 512, 130); g.fillStyle = "#ffffff"; g.font = "900 82px Arial";
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("CHECKER", 256, 70);
    })),
  }), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={1.8} d={.9} y={.004} />}
      <Box a={[1.3, 1.45, .1, .02]} mat={m.wall} position={[0, .73, -.25]} />
      {[-.66, .66].map(x => <Box key={x} a={[.1, 1.48, .14, .025]} mat={m.trim} position={[x, .74, -.22]} />)}
      <Box a={[1.54, .13, .56, .04]} mat={S(0xc8372f)} position={[0, 1.53, -.1]} />
      <Box a={[1.58, .05, .6, .02]} mat={M(0x8f2620)} position={[0, 1.45, -.1]} />
      <Plane a={[.95, .24]} mat={m.sign} ol={false} position={[0, 1.22, -.19]} />
    </group>
  );
});
