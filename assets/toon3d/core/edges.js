import { onorm } from "./materials.js";

/** The outline material for a geometry: thinner on small parts. */
export function edgeFor(geo, outlines) {
  onorm(geo);
  geo.computeBoundingSphere();
  return geo.boundingSphere.radius < .045 ? outlines.thin : outlines.thick;
}

