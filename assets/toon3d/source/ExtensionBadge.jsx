// A browser extension: a red puzzle piece. Origin: centre (it clips onto things).
import { forwardRef } from "react";
import { S } from "../core/materials.js";
import { Box, Ball } from "../core/shapes.jsx";

export default forwardRef(function ExtensionBadge(props, ref) {
  return (
    <group ref={ref} {...props}>
      <Box a={[.046, .046, .018, .005]} mat={S(0xe5484d)} />
      <Ball a={[.012, 20, 14]} mat={S(0xe5484d)} position={[0, .028, 0]} />
      <Ball a={[.012, 20, 14]} mat={S(0xe5484d)} position={[.028, 0, 0]} />
    </group>
  );
});
