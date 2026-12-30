// Poses the library robot as the agent.
import { useRef } from "react";
import { Model } from "@toon3d/core/Model.jsx";
import { P } from "@toon3d/core/palette.js";
import { bump, lerp, hash } from "@toon3d/core/util.js";
import { useScene, useT } from "./stage.js";

export function Agent() {
  const { E, anchors } = useScene(), root = useRef(), robot = useRef();
  useT(t => {
    const part = name => robot.current.getObjectByName(name);
    anchors.FILEBADGE = part("badge"); anchors.ELBOW = part("elbowR");
    part("chest").scale.setScalar(1 + Math.sin(t * 1.8) * .012);
    let yaw = Math.sin(t * .5) * .05;
    const look = (a, b, to) => { yaw = lerp(yaw, to, bump(t, a, b, .3)); };
    look(E.write, E.takeshell + 1, .35); look(E.bigmistake, E.cutnetwork + 1, .1); look(E.until, E.removecard + 1, .22);
    look(E.stillrem, E.wipemem + 1, -.4); look(E.onecred, E.swaptoken + 1, -.3);
    part("head").rotation.y = yaw;
    const reach = bump(t, E.reads - .1, E.reads_end + .9, .3);
    part("shoulderR").rotation.set(lerp(0, -.9, reach), 0, .06 + .15 * reach);
    part("elbowR").rotation.x = lerp(-.1, -.7, reach);
    // breach glitch: red flicker and jitter
    const glitch = t > E.opensemail && t < E.cutnetwork + .3 && Math.sin(t * 40) > .7;
    part("body").material.color.set(glitch ? 0xe04848 : P.agent);
    root.current.position.x = glitch ? (hash(Math.floor(t * 50)) - .5) * .03 : 0;
    anchors.glitch = glitch;
  }, 0);
  return (
    <group ref={root} position={[0, 0, -1.1]} scale={.88}>
      <Model name="Robot" ref={robot} position={[0, .76, 0]} />
    </group>
  );
}
