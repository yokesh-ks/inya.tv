// Second half: spending, memory, credentials and the phishing mail. Outer groups keep
// the pivots the labels and pop-ins use; the models are from the library.
import { useRef } from "react";
import { Model } from "@toon3d/core/Model.jsx";
import { Cyl } from "@toon3d/core/shapes.jsx";
import { S } from "@toon3d/core/materials.js";
import { P } from "@toon3d/core/palette.js";
import { PI, sm, seg, bump, lerp, pop, ease, V, vl, wpos, redraw } from "@toon3d/core/util.js";
import { useScene, useT, useAnchor } from "./stage.js";

export function Spending() {
  const { E } = useScene(), card = useRef(), bag = useRef(), lock = useRef();
  const cardAnchor = useAnchor("CARD"), bagAnchor = useAnchor("BAG"), lockAnchor = useAnchor("SPEND");
  useT(t => {
    const a = E.until - .2, b = E.removecard + .75, out = 1 - sm(b, b + .3, t);
    card.current.visible = t > a - .05 && t < b + .35; card.current.scale.setScalar(pop(t, a, .3) * out);
    bag.current.visible = t > E.realagents + .85 && t < b + .35; bag.current.scale.setScalar(pop(t, E.realagents + .9) * out);
    const c = E.removecard + .8;
    lock.current.visible = t > c - .05; lock.current.scale.setScalar(pop(t, c));
  });
  return (
    <>
      <group ref={o => { card.current = o; cardAnchor(o); }} position={[.3, .945, -.75]}><Model name="PaymentCard" position={[0, -.012, 0]} /></group>
      <group ref={o => { bag.current = o; bagAnchor(o); }} position={[.55, .995, -.7]}><Model name="GroceryBag" position={[0, -.06, 0]} /></group>
      <group ref={o => { lock.current = o; lockAnchor(o); }} position={[.3, .96, -.75]}><Model name="Padlock" position={[0, -.02, 0]} /></group>
    </>
  );
}

export function Memory() {
  const { E } = useScene(), ref = useRef(), anchor = useAnchor("ORB");
  useT(t => {
    const g = ref.current, orb = g.getObjectByName("orb").material, words = g.getObjectByName("words").material;
    g.visible = t > E.stillrem - .15; g.scale.setScalar(pop(t, E.stillrem - .1, .4)); g.rotation.y = t * .3;
    const u = sm(E.wipemem, E.wipemem + .5, t);
    redraw(words.map, u);
    const flash = bump(t, E.wipemem + .15, E.wipemem + .5, .15);
    orb.color.set(flash > .5 ? 0xffffff : P.amber); orb.opacity = lerp(.9, .35, u) + flash * .5;
  });
  return (
    <group ref={o => { ref.current = o; anchor(o); }} position={[.4, 1.6, -1.15]}><Model name="MemoryOrb" position={[0, -.1, 0]} /></group>
  );
}

export function Credential() {
  const { E } = useScene(), ref = useRef(), shard = useRef(), anchor = useAnchor("CHAIN");
  useT(t => {
    const a = E.onecred - .1, b = E.swaptoken + .85;
    ref.current.visible = t > a - .05 && t < b + .35; ref.current.scale.setScalar(pop(t, a, .3) * (1 - sm(b, b + .3, t)));
    const u = bump(t, E.onecred + .1, E.onecred + .6, .2), s = shard.current;
    s.visible = u > .02; s.scale.setScalar(u); s.position.y = 1.2 + (1 - u) * .1; s.rotation.z = t * 8;
  });
  return (
    <>
      <group ref={o => { ref.current = o; anchor(o); }} position={[-.6, 1.02, -.9]}><Model name="PasswordChain" position={[0, .02, 0]} /></group>
      <Cyl ref={shard} a={[0, .018, .05, 4]} mat={S(P.brass)} position={[-.6, 1.1, -.9]} />
    </>
  );
}

export function TokenVault() {
  const { E } = useScene(), ref = useRef();
  useT(t => {
    const g = ref.current, a = E.swaptoken + .9;
    g.visible = t > a - .05; g.scale.setScalar(pop(t, a));
    g.getObjectByName("expiry").rotation.z = -t * 1.2;
    g.getObjectByName("knob").rotation.z = Math.sin(t * 2.4) * 1.4;
    g.getObjectByName("wheel").rotation.z = sm(E.tokenvault - .2, E.tokenvault + .5, t) * PI * 1.5;
  });
  return <group ref={ref} position={[-.6, 1.02, -.9]}><Model name="Vault" position={[0, -.095, 0]} /></group>;
}

export function Phishing() {
  const { E, anchors } = useScene(), env = useRef(), ext = useRef();
  // runs after the agent has posed, so the icon sits on its forearm
  useT(t => {
    env.current.visible = t > E.opensemail - .2 && t < E.installsit + 1.2;
    env.current.position.copy(vl(V(3.5, 1.3, -.8), V(.9, 1.3, -.8), ease(seg(t, E.opensemail - .15, E.opensemail + .35))));
    env.current.getObjectByName("flap").rotation.x = -bump(t, E.installsit - .3, E.installsit + .6, .2) * 2.2;
    const b = E.cutnetwork + 1.0, x = ext.current;
    x.visible = t > E.installsit - .1 && t < b + .35;
    x.scale.setScalar(pop(t, E.installsit - .05) * (1 - sm(b, b + .3, t)));
    if (x.visible) x.position.copy(wpos(anchors.ELBOW)).add(V(.02, -.04, .05));
  });
  return (
    <>
      <group ref={env}><Model name="Envelope" position={[0, -.005, 0]} /></group>
      <group ref={ext}><Model name="ExtensionBadge" /></group>
    </>
  );
}
