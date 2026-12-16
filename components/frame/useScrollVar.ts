"use client";

import { useEffect, type RefObject } from "react";
import { clamp } from "@/lib/store";

/**
 * Writes scroll progress to the CSS variable --p on an element: 0 when its top enters at `from`
 * (a share of the screen height), 1 when it reaches `to`. `desktop` overrides both on wide screens.
 * `onChange` also receives the value.
 */
export function useScrollVar(ref: RefObject<HTMLElement | null>, from = 0.95, to = 0.3, onChange?: (p: number) => void, desktop?: readonly [number, number]) {
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onChange?.(1);
      return;
    }
    let raf = 0;
    let last = -1;
    const run = () => {
      raf = 0;
      const at = el.getBoundingClientRect().top / innerHeight;
      const [a, b] = desktop && innerWidth >= 1024 ? desktop : [from, to];
      const p = clamp((a - at) / (a - b));
      if (p === last) return;
      last = p;
      el.style.setProperty("--p", p.toFixed(4));
      onChange?.(p);
    };
    const ask = () => { raf ||= requestAnimationFrame(run); };
    run();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
    // onChange and desktop are expected to be stable
  }, [ref, from, to, onChange, desktop]);
}
