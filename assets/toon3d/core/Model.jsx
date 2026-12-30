// Library models as React Three Fiber components.
//
//   await loadModels();              // once, before the first frame
//   <Model name="Vault" />           // inside <ToonScene>
import { forwardRef, useMemo } from "react";
import { useOutlines } from "./shapes.jsx";
import { build, loadModels } from "./load.js";

export { loadModels };

/** Options: icon, state (PermissionTile), lines (Laptop), items (Checklist), logo (Desk),
 *  color and badge (Robot), shadow={false}. Other props go on the group. */
export const Model = forwardRef(function Model({ name, icon, state, lines, items, logo, color, badge, shadow, ...props }, ref) {
  const outlines = useOutlines();
  const object = useMemo(() => build(name, { icon, state, lines, items, logo, color, badge, shadow }, outlines),
    [name, icon, state, lines && lines.join(), items, logo, color, badge, shadow, outlines]);
  return <group ref={ref} {...props}><primitive object={object} /></group>;
});
