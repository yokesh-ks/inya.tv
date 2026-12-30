// A wall tile for one permission: green when allowed, red and crossed when removed.
// Origin: centre. Named part: "plate" (redraw its map with "green" or "red").
import { forwardRef, useMemo } from "react";
import { M } from "../core/materials.js";
import { Box, Plane } from "../core/shapes.jsx";
import { live } from "../core/live.js";

export default forwardRef(function PermissionTile({ icon = "file", state = "green", ...props }, ref) {
  const mat = useMemo(() => live("tile", { icon, state }), [icon, state]);
  return (
    <group ref={ref} {...props}>
      <Plane name="plate" a={[.42, .42]} mat={mat} ol={false} />
      <Box a={[.46, .46, .03, .02]} mat={M(0x17181c)} position={[0, 0, -.02]} />
    </group>
  );
});
