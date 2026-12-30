// The agent: a smooth robot with a dark face and two arms. Origin: bottom of the body.
// Named parts: "eyes" and "faceScreen" (hide the eyes and redraw the face screen with a
// mood: smile, o, worry, sly, frown, dizzy), "chest", "head", "shoulderL", "elbowL", "shoulderR", "elbowR", "badge".
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { P } from "../core/palette.js";
import { M, shine, flat, textured } from "../core/materials.js";
import { live } from "../core/live.js";
import { Part, Ball, Torus, Capsule, Plane } from "../core/shapes.jsx";
import { PI, ctex } from "../core/util.js";

const BODY = [[0, -.02], [.09, -.005], [.145, .07], [.176, .2], [.186, .34], [.174, .48], [.142, .6], [.095, .675], [.045, .708], [0, .715]];

export default forwardRef(function Robot({ color = P.agent, badge = true, ...props }, ref) {
  const m = useMemo(() => ({
    shell: shine(color, {}, .26), face: flat(P.visor), eye: flat(0xeaffff), mood: live("face", {}, { transparent: true, depthWrite: false }),
    egg: new THREE.LatheGeometry(new THREE.SplineCurve(BODY.map(q => new THREE.Vector2(...q))).getPoints(64), 72),
    badge: textured(ctex(96, 96, g => {
      g.fillStyle = "#1d2330"; g.beginPath(); g.roundRect(8, 14, 80, 72, 10); g.fill();
      g.strokeStyle = "#46c46a"; g.lineWidth = 7; g.stroke(); g.font = "900 46px Arial"; g.textAlign = "center"; g.fillText("\u{1F4C1}", 48, 60);
    }), { transparent: true }),
  }), [color]);
  m.shell.userData.role = "shell";
  return (
    <group ref={ref} {...props}>
      <group position-y={.02}>
        <Part name="body" geo={m.egg} mat={m.shell} scale={[1, 1, .8]} />
        <group name="chest" position-y={.62}>
          <group name="head" position-y={.23}>
            <Torus a={[.062, .009, 16, 64]} mat={M(P.agentDark)} position={[0, -.128, 0]} rotation-x={PI / 2} />
            <Ball a={[.162, 64, 48]} mat={m.shell} position={[0, .012, 0]} scale={[1.14, .96, 1]} />
            <Ball a={[.1635, 64, 32, PI / 2 - .9, 1.8, 1.12, .86]} mat={m.face} ol={false} position={[0, .012, 0]} scale={[1.14, .96, 1]} />
            <Ball name="faceScreen" a={[.1648, 64, 32, PI / 2 - .9, 1.8, 1.12, .86]} mat={m.mood} ol={false} position={[0, .012, 0]} scale={[1.14, .96, 1]} />
            <group name="eyes">
              {[-1, 1].map(s => (
                <group key={s} position={[s * .05, .022, .162]} rotation-y={s * .31}>
                  <Capsule a={[.017, .02, 8, 20]} mat={m.eye} ol={false} scale={[1, 1, .25]} />
                </group>
              ))}
            </group>
          </group>
          {[["L", -1], ["R", 1]].map(([side, s]) => (
            <group key={side} name={"shoulder" + side} position={[s * .23, 0, 0]} rotation={[0, 0, s * .06]}>
              <Capsule a={[.04, .2, 16, 40]} mat={m.shell} position={[0, -.15, 0]} />
              <group name={"elbow" + side} position-y={-.3} rotation-x={-.1}>
                <Capsule a={[.036, .17, 16, 40]} mat={m.shell} position={[0, -.125, 0]} />
                <Ball a={[.047, 40, 28]} mat={M(0xe8fbff)} position={[0, -.292, 0]} />
              </group>
            </group>
          ))}
          {badge && (
            <group name="badgeMount" position={[.075, -.17, .14]} rotation-y={.3}>
              <Plane name="badge" a={[.1, .1]} mat={m.badge} ol={false} position={[0, 0, .025]} />
            </group>
          )}
        </group>
      </group>
    </group>
  );
});
