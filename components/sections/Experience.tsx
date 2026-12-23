"use client";

import { useRef } from "react";
import { Reveal, Section } from "@/components/frame/Section";
import { useScrollVar } from "@/components/frame/useScrollVar";
import { auditWork, speaking } from "@/content/profile";

// Decorative candles: [open, close] on a 0 to 100 scale
const MARKET = [[20, 32], [32, 26], [26, 41], [41, 52], [52, 44], [44, 58], [58, 50], [50, 66], [66, 78], [78, 70], [70, 88]];

/** Two internships, two sides of the same numbers. The halves slide in from opposite edges and meet in the middle. */
export function Experience() {
  const halves = useRef<HTMLDivElement>(null);
  useScrollVar(halves, 1, 0.45);
  return (
    <Section id="experience" title="Experience" intro="Two finance internships, one on each side of the numbers: first the market, then the audit." note="experience" layout="wide">
      <div ref={halves} className="grid overflow-x-clip lg:grid-cols-2">
        <Reveal as="article" className="from-left flex flex-col border border-line bg-panel">
          <header className="px-5 pt-7 lg:px-9 lg:pt-10">
            <p className="text-lg text-up">The market side</p>
            <h3 className="mt-2 text-[clamp(1.8rem,3.2vw,3.2rem)]">Stocnerv Learning</h3>
            <p className="mt-2 text-soft">Intern, July to September 2023</p>
          </header>
          <ul className="px-5 pt-6 lg:px-9 lg:text-lg">
            <li className="border-t border-line py-4">Analysed companies&rsquo; financial statements.</li>
            <li className="border-y border-line py-4">Applied technical indicators to predict price movements.</li>
          </ul>
          <svg viewBox="0 24 440 100" preserveAspectRatio="none" aria-hidden className="mt-auto h-40 w-full pt-8 lg:h-56">
            {MARKET.map(([o, c], i) => (
              <g key={i} className="candle" style={{ "--i": i * 2, transformBox: "fill-box" } as React.CSSProperties} fill={c > o ? "var(--color-up)" : "var(--color-down)"}>
                <rect x={i * 40 + 19} y={122 - Math.max(o, c) - 8} width="2" height={Math.abs(c - o) + 16} />
                <rect x={i * 40 + 8} y={122 - Math.max(o, c)} width="24" height={Math.abs(c - o)} />
              </g>
            ))}
          </svg>
        </Reveal>
        <Reveal as="article" className="from-right border border-line bg-[#143427] max-lg:border-t-0 lg:border-l-0">
          <header className="px-5 pt-7 lg:px-9 lg:pt-10">
            <p className="text-lg text-[#6fe0a6]">The audit side</p>
            <h3 className="mt-2 text-[clamp(1.8rem,3.2vw,3.2rem)]">CRA &amp; Associates</h3>
            <p className="mt-2 text-[#b9cdc2]">Audit intern, February to June 2026</p>
          </header>
          <ul className="px-5 pt-6 pb-8 lg:px-9 lg:pb-10">
            {auditWork.map((w, i) => (
              <li key={w.title} className="flex items-start gap-5 border-t border-[#2f5a46] py-5 last:border-b" style={{ "--i": i * 2 } as React.CSSProperties}>
                <span aria-hidden className="mark mt-0.5 grid size-9 shrink-0 place-items-center bg-up"><svg viewBox="0 0 16 16" className="size-5"><path d="M2 9l4 4 8-11" fill="none" stroke="#06110d" strokeWidth="2.4" /></svg></span>
                <span className="leading-snug lg:text-lg"><strong className="block text-xl font-semibold">{w.title}</strong><span className="text-[#b9cdc2]">{w.detail}</span></span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <h3 className="mt-14 text-2xl lg:mt-20">Conference presentations</h3>
      <ul className="mt-5">
        {speaking.map((s) => (
          <li key={s.title} className="grid gap-x-10 gap-y-1 border-t border-line py-6 leading-snug last:border-b lg:grid-cols-[12rem_1.2fr_1fr]">
            <p className="text-soft">{s.date}</p>
            <p className="text-xl font-semibold">{s.title}<span className="mt-1 block text-base font-normal">{s.place}</span></p>
            <p className="text-soft max-lg:mt-2">{s.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
