// Gunmetal safe with a chrome dial and brass wheel. Origin: middle of the base.
// Named parts to turn about z: "knob", "expiry" (the lit ring), "wheel".
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { P } from "../core/palette.js";
import { M, S, shine, flat, textured } from "../core/materials.js";
import { Box, Ball, Circle, Ring, Torus, Cyl, Shadow } from "../core/shapes.jsx";
import { PI, ctex } from "../core/util.js";

export default forwardRef(function Vault({ shadow = true, ...props }, ref) {
  const m = useMemo(() => ({
    gold: shine(P.brass, { emissive: 0x3a2500 }),
    glow: flat(0x56e08a, { side: THREE.DoubleSide }),
    dial: textured(ctex(256, 256, g => {
      g.fillStyle = "#eef2f7"; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = "#1d1a1f"; g.lineCap = "round";
      for (let i = 0; i < 40; i++) {
        const a = i * PI / 20, r = i % 5 ? 108 : 92; g.lineWidth = i % 5 ? 4 : 9;
        g.beginPath(); g.moveTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); g.lineTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); g.stroke();
      }
    })),
  }), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.3} d={.2} />}
      <group position-y={.095}>
        <Box a={[.21, .2, .13, .018]} mat={S(P.gunmetal)} position={[0, .02, 0]} />
        {[-1, 1].map(s => <Box key={s} a={[.04, .022, .11, .006]} mat={M(0x1b1d21)} position={[s * .07, -.084, 0]} />)}
        <Box a={[.176, .168, .016, .007]} mat={S(P.gunmetalLight)} position={[0, .02, .068]} />
        {[-1, 1].map(s => <Cyl key={s} a={[.009, .009, .036, 16]} mat={S(P.chrome)} position={[-.092, .02 + s * .048, .074]} />)}
        {[-1, 1].map(x => [-1, 1].map(y => <Ball key={x + "," + y} a={[.0055, 12, 8]} mat={S(P.chrome)} ol={false} position={[x * .072, .02 + y * .068, .077]} />))}
        <Circle a={[.038, 48]} mat={m.dial} ol={false} position={[0, .052, .0775]} />
        <group name="knob" position={[0, .052, .084]}>
          <Cyl a={[.016, .019, .014, 32]} mat={S(P.chrome)} rotation-x={PI / 2} />
          <Box a={[.004, .014, .003]} mat={M(0x1b1d21)} ol={false} position={[0, .009, .008]} />
        </group>
        <Ring name="expiry" a={[.043, .05, 64, 1, 0, PI * 1.6]} mat={m.glow} ol={false} position={[0, .052, .078]} />
        <group name="wheel" position={[0, -.028, .086]}>
          <Torus a={[.027, .0055, 12, 40]} mat={m.gold} />
          {[0, 1, 2].map(i => <Box key={i} a={[.058, .006, .006, .002]} mat={m.gold} ol={false} rotation-z={i * PI / 3} />)}
          <Cyl a={[.009, .009, .016, 20]} mat={S(P.chrome)} position={[0, 0, .002]} rotation-x={PI / 2} />
        </group>
      </group>
    </group>
  );
});
