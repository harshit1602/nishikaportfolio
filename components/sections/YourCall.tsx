"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/frame/Section";
import { calls } from "@/content/profile";

type Candle = [open: number, close: number, low: number, high: number];
type Round = { ask: string; name: string; answer: "up" | "down"; why: string; record: string; before: Candle[]; key: Candle; after: Candle[] };

// Textbook shapes drawn for the game, not real prices
const rounds: Round[] = [
  {
    ask: "Prices keep falling. Then this candle appears. Where do they go next?",
    name: "Hammer", answer: "up",
    why: "Sellers pushed the price down, and buyers brought it all the way back.",
    record: "I called 6 of 6 Hammers right.",
    before: [[88, 80, 77, 92], [80, 83, 78, 86], [83, 70, 67, 85], [70, 62, 58, 73], [62, 65, 60, 68], [65, 52, 49, 67], [52, 43, 40, 54]],
    key: [39, 43, 16, 44],
    after: [[43, 52, 41, 55], [52, 49, 46, 56], [49, 63, 47, 66], [63, 76, 61, 80]],
  },
  {
    ask: "Prices have been climbing. Then one long candle with no wicks. Where next?",
    name: "Marubozu", answer: "down",
    why: "Sellers stayed in control from the open to the close.",
    record: "I called 18 of 21 Marubozu patterns right.",
    before: [[30, 38, 27, 41], [38, 35, 32, 42], [35, 48, 33, 51], [48, 56, 45, 59], [56, 53, 50, 60], [53, 68, 51, 71], [68, 80, 66, 84]],
    key: [80, 50, 50, 80],
    after: [[50, 43, 39, 53], [43, 46, 41, 49], [46, 33, 30, 48], [33, 22, 18, 35]],
  },
];

const STEP = 50;
const y = (v: number) => 300 - v * 3;

function Bar({ c, i, className = "", delay = 0 }: { c: Candle; i: number; className?: string; delay?: number }) {
  const [o, cl, lo, hi] = c;
  const x = i * STEP + 25;
  return (
    <g className={className} style={{ "--i": delay, transformBox: "fill-box" } as React.CSSProperties} fill={cl > o ? "#6fe0a6" : "var(--color-down)"}>
      <rect x={x - 1.25} y={y(hi)} width="2.5" height={y(lo) - y(hi)} />
      <rect x={x - 14} y={y(Math.max(o, cl))} width="28" height={Math.abs(cl - o) * 3} />
    </g>
  );
}

/** A two-round game. Visitors read a candlestick pattern before they see how the project's own calls turned out. */
export function YourCall() {
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<"up" | "down" | null>(null);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);
  const r = rounds[round];

  // Keep keyboard users in place when the buttons they pressed are swapped out
  useEffect(() => {
    if (!moved.current) return;
    (pick ? result.current : heading.current)?.focus({ preventScroll: true });
  }, [pick, round, over]);

  const choose = (p: "up" | "down") => { moved.current = true; setPick(p); if (p === r.answer) setScore((s) => s + 1); };
  const next = () => { if (round + 1 < rounds.length) { setRound(round + 1); setPick(null); } else setOver(true); };
  const again = () => { setRound(0); setPick(null); setScore(0); setOver(false); };

  return (
    <Reveal as="section" className="relative bg-[#0f4a30]">
      <div id="your-call" className="grid items-center gap-x-14 gap-y-8 px-(--side) py-16 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:py-20">
        <div>
          <h2 className="text-[clamp(3rem,7.4vw,7.6rem)] leading-[0.92] font-bold tracking-[-0.035em]">Your call</h2>
          {over ? (
            <div ref={result} tabIndex={-1} className="slide-up mt-7 outline-none">
              <p className="max-w-md text-[clamp(1.3rem,1.9vw,1.9rem)] leading-tight font-medium">You got {score} of {rounds.length}. I made {calls.total} calls like these and got {calls.right} right.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn light">See all {calls.total}</a>
                <button type="button" onClick={again} className="btn outline-light">Play again</button>
              </div>
            </div>
          ) : (
            <>
              <p ref={heading} tabIndex={-1} className="mt-7 max-w-md text-[clamp(1.3rem,1.9vw,1.9rem)] leading-tight font-medium outline-none">{r.ask}</p>
              {pick ? (
                <div ref={result} tabIndex={-1} className="slide-up mt-7 max-w-md outline-none">
                  <p className="text-lg leading-snug"><strong className="font-semibold">{pick === r.answer ? `Good call. ${r.answer === "up" ? "Up" : "Down"} is the textbook reading.` : `Not this time. The textbook reading is ${r.answer}.`}</strong> This is a {r.name}. {r.why}</p>
                  <p className="mt-4 text-lg font-semibold text-[#9df0c4]">{r.record}</p>
                  <button type="button" onClick={next} className="btn light mt-6">{round + 1 < rounds.length ? "Next chart" : "See my score"}</button>
                </div>
              ) : (
                <div className="mt-8 flex gap-3">
                  <button type="button" onClick={() => choose("up")} className="btn light call"><svg viewBox="0 0 12 10" aria-hidden className="mr-2.5 w-3.5"><path d="M6 0l6 10H0z" fill="currentColor" /></svg>Up</button>
                  <button type="button" onClick={() => choose("down")} className="btn light call"><svg viewBox="0 0 12 10" aria-hidden className="mr-2.5 w-3.5"><path d="M6 10L0 0h12z" fill="currentColor" /></svg>Down</button>
                </div>
              )}
            </>
          )}
        </div>
        <figure>
          <svg key={round} viewBox="0 0 600 310" role="img" aria-label={pick ? `${r.name} pattern, after which the price goes ${r.answer}` : "Seven candles, then one highlighted candle. The rest of the chart is hidden."} className="w-full">
            {[0, 25, 50, 75, 100].map((v) => <line key={v} x1="0" x2="600" y1={y(v)} y2={y(v)} stroke="#2b6b4c" />)}
            <rect x={7 * STEP} y="0" width={STEP} height="300" fill="#fff" opacity="0.1" />
            {r.before.map((c, i) => <Bar key={i} c={c} i={i} className="candle" delay={i * 2} />)}
            <Bar c={r.key} i={7} className="candle" delay={17} />
            {pick
              ? r.after.map((c, i) => <Bar key={i} c={c} i={8 + i} className="pop" delay={i} />)
              : <g className="unknown">{[8, 9, 10, 11].map((i) => <rect key={i} x={i * STEP + 11} y="90" width="28" height="120" fill="none" stroke="#7fb79b" strokeWidth="1.5" strokeDasharray="5 5" />)}</g>}
          </svg>
          <figcaption className="mt-3 text-[0.95rem] text-[#b9d6c6]">Chart {round + 1} of {rounds.length}. Drawn as an example, not real prices.</figcaption>
        </figure>
      </div>
    </Reveal>
  );
}
