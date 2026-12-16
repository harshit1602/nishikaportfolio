"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, sheets } from "@/lib/store";

const N = sheets.length;
// Rising candles, one per section: [bottom, height] in percent
const SHAPE = [[4, 22], [16, 24], [26, 22], [34, 26], [30, 18], [38, 28], [52, 22], [48, 20], [58, 24], [70, 28]];

/** A chart that gains one candle for every section read. It shows how far you are and what comes next. */
export function Progress({ active, onActive }: { active: number; onActive: (i: number) => void }) {
  const chart = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const at = scrollY + innerHeight * 0.45;
      const tops = sheets.map((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? 0) + scrollY);
      const end = document.documentElement.scrollHeight;
      let i = tops.findLastIndex((t) => t <= at);
      if (i < 0) i = 0;
      const atEnd = scrollY + innerHeight >= end - 8;
      const read = atEnd ? N : i + clamp((at - tops[i]) / ((tops[i + 1] ?? end) - tops[i]));
      chart.current?.style.setProperty("--read", read.toFixed(3));
      if (line.current) line.current.style.scale = `${read / N} 1`;
      setComplete(atEnd);
      onActive(atEnd ? N - 1 : i);
    };
    const ask = () => { raf ||= requestAnimationFrame(run); };
    run();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, [onActive]);

  const next = sheets[active + 1];
  return (
    <>
      <div ref={line} aria-hidden className="absolute inset-x-0 -top-0.5 h-0.5 origin-left bg-up xl:hidden" style={{ scale: "0 1" }} />
      <div className="hidden shrink-0 items-center gap-4 border-l border-line pr-4 pl-4 text-[0.95rem] xl:flex">
        {next && <a href={`#${next.id}`} className="hidden pt-0.5 text-soft transition-colors hover:text-text min-[1400px]:block">Next: <span className="font-semibold text-text">{next.name}</span></a>}
        <div ref={chart} aria-hidden className="flex h-7 w-28 items-stretch gap-0.5">
          {SHAPE.map(([b, h], i) => (
            <span key={i} className="relative grow border-b border-line">
              <span className="absolute inset-x-0 bg-line" style={{ bottom: `${b}%`, height: `${h}%` }} />
              <span className={`absolute inset-x-0 origin-bottom ${complete ? "bg-[#9df0c4]" : "bg-up"}`} style={{ bottom: `${b}%`, height: `${h}%`, scale: `1 clamp(0, calc(var(--read, 0) - ${i}), 1)` }} />
            </span>
          ))}
        </div>
        <span className={`min-w-14 pt-0.5 ${complete ? "font-semibold text-up" : "text-soft"}`}>{complete ? "All read" : `${active + 1} of ${N}`}</span>
      </div>
    </>
  );
}
