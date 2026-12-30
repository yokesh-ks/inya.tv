// Manila folder with loose papers. Origin: middle of the bottom edge.
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { M, painted, grain } from "../core/materials.js";
import { Plate, Box, Shadow } from "../core/shapes.jsx";
import { hash } from "../core/util.js";

export default forwardRef(function Folder({ shadow = true, ...props }, ref) {
  const card = useMemo(() => painted(grain(P.manila, .07, 3)), []), paper = useMemo(() => painted(grain(P.paper, .025)), []);
  return (
    <group ref={ref} {...props}>
      {shadow && <Shadow w={.3} d={.12} />}
      <group scale={.33}>
        <Plate a={[[[-.3, 0], [.3, 0], [.3, .39], [.02, .39], [-.035, .435], [-.3, .435]], .008, .012]} mat={card} position={[0, 0, -.035]} />
        {[0, 1, 2, 3].map(i => (
          <Plate key={i} a={[[[-.27, .012], [.27, .012], [.27, .4 - i * .006], [-.27, .4 - i * .006]], .0025, .004]} mat={paper}
            position={[0, 0, -.022 + i * .006]} rotation-z={(hash(i) - .5) * .03} />
        ))}
        <group position={[0, .002, .014]} rotation-x={.1}>
          <Plate a={[[[-.305, 0], [.305, 0], [.305, .345], [-.305, .345]], .008, .012]} mat={card} />
          <Box a={[.2, .065, .003, .001]} mat={paper} ol={false} position={[0, .22, .0125]} />
          {[[.232, .14], [.21, .1]].map(([y, w]) => <Box key={y} a={[w, .006, .001, .0004]} mat={M(P.ink)} ol={false} position={[0, y, .0145]} />)}
        </group>
      </group>
    </group>
  );
});
