import AdminAccess from "./AdminAccess.astro";
import AllFixed from "./AllFixed.astro";
import DataCenter from "./DataCenter.astro";
import FullAccess from "./FullAccess.astro";
import GpuPrice from "./GpuPrice.astro";
import StopCondition from "./StopCondition.astro";
import TinyBlock from "./TinyBlock.astro";
import type { sceneNames } from "./names";

export const scenes = {
  "data-center": DataCenter,
  "admin-access": AdminAccess,
  "full-access": FullAccess,
  "stop-condition": StopCondition,
  "gpu-price": GpuPrice,
  "all-fixed": AllFixed,
  "tiny-block": TinyBlock,
} satisfies Record<(typeof sceneNames)[number], unknown>;
