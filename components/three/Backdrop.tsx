"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const ParticleMarket = dynamic(() => import("./ParticleMarket"), { ssr: false });

const QUERY = "(prefers-reduced-motion: reduce)";
const watch = (cb: () => void) => {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
let webgl: boolean | undefined;
export const hasWebGL = () => {
  if (webgl === undefined) {
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch { webgl = false; }
  }
  return webgl;
};
export const useCalm = () => useSyncExternalStore<boolean | null>(watch, () => matchMedia(QUERY).matches, () => null);

export function Backdrop() {
  const calm = useCalm();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {calm !== null && hasWebGL() && <ParticleMarket key={String(calm)} calm={calm} />}
    </div>
  );
}
