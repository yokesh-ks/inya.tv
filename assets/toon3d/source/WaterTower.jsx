// A town water tower: steel tank on braced legs. Origin: on the ground, in the middle.
// Option: label (text painted on the tank).
import { forwardRef, useMemo } from "react";
import { S, textured } from "../core/materials.js";
import { Box, Cyl, Ball, Torus, Plane, Shadow } from "../core/shapes.jsx";
import { PI, ctex } from "../core/util.js";

export default forwardRef(function WaterTower({ shadow = true, label = "TOWN", ...props }, ref) {
  const name = useMemo(() => textured(ctex(256, 128, g => {
    g.clearRect(0, 0, 256, 128); g.fillStyle = "#1f3a52"; g.font = "900 64px Arial";
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, 128, 66);
  }), { transparent: true }), [label]);
  const steel = S(0x8d949c), tank = S(0xcfe0ea), cap = S(0x4d7894);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={1.4} />}
      {[[-.34, -.34], [.34, -.34], [-.34, .34], [.34, .34]].map(([x, z], i) => (
        <Cyl key={i} a={[.035, .05, 1.34, 16]} mat={steel} position={[x, .67, z]} />
      ))}
      {[.45, .95].map(y => [-.34, .34].map(z => <Box key={y + "x" + z} a={[.7, .03, .03, .01]} mat={steel} position={[0, y, z]} />))}
      {[.45, .95].map(y => [-.34, .34].map(x => <Box key={y + "z" + x} a={[.03, .03, .7, .01]} mat={steel} position={[x, y, 0]} />))}
      <Cyl a={[.07, .07, 1.3, 20]} mat={cap} position={[0, .65, 0]} />
      <Cyl a={[.56, .56, .72, 48]} mat={tank} position={[0, 1.68, 0]} />
      <Cyl a={[.56, .2, .2, 48]} mat={tank} position={[0, 1.22, 0]} />
      <Cyl a={[.03, .62, .3, 48]} mat={cap} position={[0, 2.19, 0]} />
      <Ball a={[.06, 20, 14]} mat={cap} position={[0, 2.37, 0]} />
      {[1.34, 2.03].map(y => <Torus key={y} a={[.565, .022, 10, 60]} mat={cap} position={[0, y, 0]} rotation-x={PI / 2} />)}
      <Plane a={[.72, .36]} mat={name} ol={false} position={[0, 1.68, .57]} />
    </group>
  );
});
