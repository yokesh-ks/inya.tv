// The room, the branded desk and the permission board.
import { useRef } from "react";
import { Model } from "@toon3d/core/Model.jsx";
import { sm, lerp, bump, redraw } from "@toon3d/core/util.js";
import { useScene, useT } from "./stage.js";

export const Stage = ({ logo }) => (<><Model name="Room" /><Model name="Desk" logo={logo} position={[0, 0, -.95]} /></>);

function Slot({ name, index, x }) {
  const { E } = useScene(), tile = useRef(), drawn = useRef("green");
  const narrowAt = { file: E.sofolder + .4, shell: E.takeshell + 1.2, network: E.cutnetwork + 1.1, memory: E.wipemem + 1.2, token: E.swaptoken + 1.0 }[name];
  useT(t => {
    const g = tile.current, plate = g.getObjectByName("plate");
    const state = name === "card" && t > E.removecard + .75 ? "red" : "green";
    if (drawn.current !== state) { redraw(plate.material.map, state); drawn.current = state; }
    const a = E.check + index * .42;
    g.scale.setScalar(1 + bump(t, a, a + .5, .2) * .22);
    const u = narrowAt === undefined ? 0 : sm(narrowAt, narrowAt + .4, t);
    plate.scale.set(1, lerp(1, .4, u), 1); plate.position.y = lerp(0, -.09, u);
  });
  return <Model name="PermissionTile" ref={tile} icon={name} position={[x, 1.6, -2.59]} />;
}

export const Board = () => ["file", "shell", "network", "card", "memory", "token"].map((k, i) => <Slot key={k} name={k} index={i} x={-1.25 + i * .5} />);
