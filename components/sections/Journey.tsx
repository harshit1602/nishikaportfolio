"use client";

import { useCallback, useRef, useState } from "react";
import { Section } from "@/components/frame/Section";
import { useScrollVar } from "@/components/frame/useScrollVar";
import { journey } from "@/content/profile";
import { clamp } from "@/lib/store";

const TOP = 14;
const N = journey.length;
const totals = journey.map((_, i) => journey.slice(0, i + 1).reduce((n, y) => n + y.items.length, 0));
/** On desktop the chart holds still for this stretch of scrolling while it builds. */
const HOLD = [0.4, -0.38] as const;
const up = (v: number) => `${(v / TOP) * 100}%`;

/** Milestones as a candlestick chart. Scrolling is the clock: each year's candle grows as the chart moves up the screen. */
export function Journey() {
  const chart = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(N - 1);
  const [picked, setPicked] = useState<number | null>(null);
  const onScroll = useCallback((p: number) => {
    setReached(clamp(Math.ceil(p * N) - 1, 0, N - 1));
    if (p < 1) setPicked(null);
  }, []);
  useScrollVar(chart, 0.6, 0.12, onScroll, HOLD);
  const open = picked ?? reached;
  const year = journey[open];

  return (
    <Section id="journey" title="Journey" intro="Keep scrolling and watch my record build. Each candle is a year, and it grows by the milestones I added." note="journey" layout="wide">
      <div ref={chart}>
      <div className="border border-line bg-panel lg:sticky lg:top-28 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div role="group" aria-label="Years" className="relative grid h-80 grid-cols-6 pr-9 lg:h-[min(34rem,calc(100svh-12rem))] lg:pr-14">
          {[0, 4, 8, 12].map((n) => (
            <div key={n} aria-hidden className="pointer-events-none absolute inset-x-0 border-t border-line/70" style={{ bottom: `calc(2.75rem + (100% - 2.75rem) * ${n / TOP})` }}>
              {n !== totals[reached] && <span className="absolute right-2.5 bottom-0 text-sm text-soft lg:right-4">{n}</span>}
            </div>
          ))}
          {/* The running total, shown the way a trading screen marks the last price */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 z-10 border-t border-dashed border-[#6fe0a6] transition-[bottom] duration-500" style={{ bottom: `calc(2.75rem + (100% - 2.75rem) * ${totals[reached] / TOP})` }}>
            <span className="absolute right-0 -translate-y-1/2 bg-[#6fe0a6] px-2 pt-0.5 text-sm font-semibold text-[#06110d] lg:px-3 lg:text-base">{totals[reached]}</span>
          </div>
          {journey.map((y, i) => {
            const from = i ? totals[i - 1] : 0;
            const on = open === i;
            return (
              <button
                key={y.year} type="button" aria-pressed={on} aria-label={`${y.year}: ${y.items.length} milestones, ${totals[i]} in total`}
                onClick={() => setPicked(i)} onMouseEnter={() => setPicked(i)} onMouseLeave={() => setPicked(null)}
                className={`relative border-r border-line/50 transition-colors ${on ? "bg-raise" : ""}`}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 bottom-11 block">
                  <span className="grow-on-scroll absolute left-1/2 w-0.5 -translate-x-1/2 bg-up" style={{ "--i": i, bottom: up(from - (i ? 0.45 : 0)), height: up(totals[i] - from + (i ? 0.9 : 0.45)) } as React.CSSProperties} />
                  <span className={`grow-on-scroll absolute left-1/2 w-3/5 max-w-24 -translate-x-1/2 border-2 border-up transition-colors ${on ? "bg-up" : "bg-[#1d5238]"}`} style={{ "--i": i, bottom: up(from), height: up(totals[i] - from) } as React.CSSProperties} />
                </span>
                <span className={`absolute inset-x-0 bottom-0 grid h-11 place-items-center border-t border-line pt-0.5 lg:text-lg ${on ? "font-semibold text-up" : "text-soft"}`}>{y.year}</span>
              </button>
            );
          })}
        </div>
        <div className="min-h-[25rem] border-t border-line px-5 py-6 lg:min-h-0 lg:border-t-0 lg:border-l lg:px-8 lg:py-9">
          <div key={year.year} className="slide-up">
            <p className="text-5xl font-semibold tracking-tight [font-stretch:112%] lg:text-7xl">{year.year}</p>
            <p className="mt-2 text-lg leading-snug text-soft">{year.line}</p>
            <ul className="mt-6 grid gap-4">
              {year.items.map((m) => <li key={m.title} className="border-t border-line pt-3 leading-snug"><strong className="font-semibold">{m.title}</strong><span className="block text-soft">{m.detail}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
      <div aria-hidden className="hidden motion-safe:lg:block lg:h-[55svh]" />
      </div>
    </Section>
  );
}
