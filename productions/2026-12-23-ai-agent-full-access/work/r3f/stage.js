// This video's timing context. The models themselves live in assets/toon3d.
import { createContext, useContext, useMemo } from "react";
import { useFrame } from "@react-three/fiber";

/** { E, clock, anchors } */
export const Ctx = createContext(null);
export const useScene = () => useContext(Ctx);

/** Run `fn(t)` on every seek. Lower priorities run first; the camera renders last. */
export function useT(fn, priority = 1) {
  const { clock } = useScene();
  useFrame(() => fn(clock.t), priority);
}

/** Keep the three object in `anchors[name]` for labels to follow. */
export const useAnchor = name => { const { anchors } = useScene(); return useMemo(() => o => { if (o) anchors[name] = o; }, [anchors, name]); };
