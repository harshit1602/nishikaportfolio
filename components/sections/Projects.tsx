"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Reveal, Section } from "@/components/frame/Section";
import { hasWebGL, useCalm } from "@/components/three/Backdrop";
import { studies } from "@/lib/site";
import { calls, lenders, ratios, ratioText } from "@/content/profile";

const SheetChart = dynamic(() => import("@/components/three/SheetChart"), { ssr: false });

const Brief = ({ rows }: { rows: [string, string][] }) => (
  <dl className="grid border-b border-line lg:grid-cols-3">
    {rows.map(([k, v]) => (
      <div key={k} className="border-b border-line px-5 pt-4 pb-3.5 leading-snug last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0">
        <dt className="font-semibold text-up">{k}</dt>
        <dd className="mt-1">{v}</dd>
      </div>
    ))}
  </dl>
);

/** Text names the page it opens, which helps readers and search engines alike. */
const More = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <Link href={studies[i].path} className="font-semibold text-up underline underline-offset-4">{children}</Link>
);

const patterns = [
  { name: "Hammer", right: 6, of: 6 },
  { name: "Marubozu", right: 18, of: 21 },
  { name: "All patterns", right: calls.right, of: calls.total },
];

function Predictions() {
  return (
    <article className="border border-line bg-panel">
      <header className="border-b border-line bg-raise px-5 pt-4 pb-3"><h3 className="text-2xl">Stock price prediction with candlestick patterns</h3></header>
      <Brief rows={[
        ["Question", "Can technical and fundamental analysis call a price move two months ahead?"],
        ["Method", "Three months of research and 40 predictions, checked against what the market did."],
        ["Result", `${calls.right} of ${calls.total} calls were right, with an average return of ${calls.averageReturn}.`],
      ]} />
      <Reveal className="grid gap-x-10 gap-y-8 px-5 py-7 lg:px-10 lg:py-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <figure>
          <svg viewBox="0 0 400 190" role="img" aria-label={`${calls.right} green candles for correct calls and ${calls.total - calls.right} red candles for wrong ones`} className="w-full">
            {Array.from({ length: calls.total }, (_, i) => {
              const hit = i < calls.right;
              const col = i % 10;
              const row = Math.floor(i / 10);
              const tall = 20 + ((i * 7) % 5) * 2.4;
              const x = col * 40 + 20;
              const y = row * 48 + 24;
              return (
                <g key={i} className="candle" style={{ "--i": i, transformBox: "fill-box" } as React.CSSProperties} fill={hit ? "var(--color-up)" : "var(--color-down)"}>
                  <rect x={x - 1} y={y - tall / 2 - 5} width="2" height={tall + 10} />
                  <rect x={x - 8} y={y - tall / 2} width="16" height={tall} />
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-3 flex flex-wrap gap-x-6 text-[0.95rem] text-soft">
            <span><span aria-hidden className="mr-2 inline-block size-3 bg-up" />{calls.right} right</span>
            <span><span aria-hidden className="mr-2 inline-block size-3 bg-down" />{calls.total - calls.right} wrong</span>
            <span>One candle per prediction</span>
          </figcaption>
        </figure>
        <div>
          <p className="text-[clamp(3.6rem,10vw,10rem)] leading-none font-bold tracking-[-0.04em] [font-stretch:112%]">{(calls.right / calls.total) * 100}%</p>
          <p className="mt-1 text-soft">of calls were right</p>
          <ul className="mt-6 grid gap-3.5">
            {patterns.map((p, i) => (
              <li key={p.name}>
                <span className="flex justify-between leading-snug"><span>{p.name}</span><span className="font-semibold">{p.right} of {p.of}</span></span>
                <span aria-hidden className="mt-1 block h-2 bg-line"><span className="wide block h-full bg-up" style={{ width: `${(p.right / p.of) * 100}%`, "--i": i } as React.CSSProperties} /></span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line px-5 pt-4 pb-3.5 lg:px-10">
        <More i={0}>Read the candlestick pattern project</More>
        <p className="text-[0.95rem] text-soft">Academic research, not investment advice.</p>
      </div>
    </article>
  );
}

function Lenders() {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const calm = useCalm();
  const box = useRef<HTMLDivElement>(null);
  const ratio = ratios[active];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "500px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <article className="border border-line bg-panel">
      <header className="border-b border-line bg-raise px-5 pt-4 pb-3"><h3 className="text-2xl">HDFC, ICICI and IDFC ratio analysis</h3></header>
      <Brief rows={[
        ["Question", "Which of three Finnifty lenders is in the best financial shape?"],
        ["Method", "Three months comparing profitability, liquidity, efficiency and leverage ratios."],
        ["Result", "HDFC and ICICI were stronger. IDFC trailed on most ratios."],
      ]} />
      <div className="grid lg:grid-cols-[1fr_1.7fr]">
        <div className="border-b border-line px-5 py-6 lg:border-r lg:border-b-0">
          <p className="text-soft">Pick a ratio to rebuild the chart.</p>
          <table className="grid-table mt-4 text-[0.95rem]">
            <thead><tr><th>Ratio</th>{lenders.map((l) => <th key={l} className="!text-right">{l}</th>)}</tr></thead>
            <tbody>
              {ratios.map((r, i) => (
                <tr key={r.name} onClick={() => setActive(i)} className={`cursor-pointer transition-colors ${active === i ? "bg-[#1d5238]" : "hover:bg-raise"}`}>
                  <th scope="row" className="!p-0 font-medium"><button type="button" aria-pressed={active === i} className="w-full px-3 pt-3 pb-2.5 text-left leading-tight">{r.name}</button></th>
                  {lenders.map((l, k) => <td key={l} className={`!px-2.5 !text-right ${r.best === k ? "font-bold text-[#6fe0a6]" : ""}`}>{ratioText(r, k)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[0.95rem] leading-snug text-soft">
            {ratio.name === "Debt to equity" ? "Lower is stronger here, and ICICI carried the least debt for its equity." : ratio.name === "Current ratio" ? "Higher is stronger. HDFC was best placed to meet short-term dues." : "ICICI kept the most profit from each rupee earned. The report ranks IDFC lower."}
          </p>
        </div>
        <div ref={box} className="relative h-[21rem] cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing lg:h-[33rem]">
          {near && calm !== null && hasWebGL() && <SheetChart active={active} calm={calm} />}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {lenders.map((l, i) => (
              <p key={l} data-bar={i} className="absolute top-0 left-0 pb-2 text-center leading-tight whitespace-nowrap">
                <span className="text-soft">{l}</span>
                <strong className={`block text-xl font-bold [font-stretch:112%] lg:text-2xl ${ratio.best === i ? "text-up" : ""}`}>{ratioText(ratio, i)}</strong>
              </p>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-line px-5 pt-4 pb-3.5 lg:px-10"><More i={1}>Read the full HDFC, ICICI and IDFC ratio analysis</More></p>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Two research projects. Each one starts with a question and ends with a number." note="projects" layout="wide">
      <div className="grid gap-10 lg:gap-16">
        <Predictions />
        <Lenders />
      </div>
    </Section>
  );
}
