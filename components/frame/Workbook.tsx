"use client";

import { useEffect, useRef, useState } from "react";
import { person } from "@/content/profile";
import { sheets } from "@/lib/store";
import { Progress } from "./Progress";
import { useSite } from "./SiteState";

const LETTERS = "ABCDEFGHIJKL";
const ROW = 40;

/**
 * The page is framed like a spreadsheet: a formula bar that says where you are, column letters,
 * row numbers and sheet tabs. On desktop the name box follows the pointer from cell to cell.
 */
export function Workbook({ children }: { children: React.ReactNode }) {
  const { marketing, setMarketing } = useSite();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rows, setRows] = useState(0);
  const main = useRef<HTMLElement>(null);
  const letters = useRef<HTMLDivElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const nameBox = useRef<HTMLSpanElement>(null);
  const strip = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = main.current!;
    const ro = new ResizeObserver(() => setRows(Math.floor(el.offsetHeight / ROW)));
    ro.observe(el);
    // The game sits between two sheets, so it only borrows the formula bar
    const game = document.getElementById("your-call");
    const gameIo = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { rootMargin: "-40% 0px -60% 0px" });
    if (game) gameIo.observe(game);

    let col = -1;
    let row = -1;
    const onMove = (e: PointerEvent) => {
      const side = gutter.current?.offsetWidth ?? 0;
      if (e.pointerType !== "mouse" || !side) return;
      const c = Math.min(11, Math.max(0, Math.floor(((e.clientX - side) / (innerWidth - side)) * 12)));
      const r = Math.max(0, Math.floor((e.clientY + scrollY - el.offsetTop) / ROW));
      if (c === col && r === row) return;
      letters.current?.children[col]?.removeAttribute("data-on");
      gutter.current?.children[row]?.removeAttribute("data-on");
      col = c;
      row = r;
      letters.current?.children[c]?.setAttribute("data-on", "");
      gutter.current?.children[r]?.setAttribute("data-on", "");
      if (nameBox.current) nameBox.current.textContent = `${LETTERS[c]}${r + 1}`;
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      gameIo.disconnect();
      removeEventListener("pointermove", onMove);
    };
  }, []);

  // The tab strip is wider than a phone, so keep the open sheet in view.
  useEffect(() => {
    const box = strip.current;
    const tab = box?.children[active] as HTMLElement | undefined;
    if (box && tab) box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ground">
        <div className="flex h-14 items-center gap-3 px-5 lg:gap-6 lg:px-4">
          <a href="#top" className="shrink-0 pt-0.5 font-semibold tracking-tight sm:text-lg [font-stretch:112%]">{person.name}</a>
          <div className="hidden h-9 min-w-0 grow items-stretch border border-line bg-panel text-[0.95rem] lg:flex">
            <span ref={nameBox} aria-hidden className="grid w-16 shrink-0 place-items-center border-r border-line pt-0.5">A1</span>
            <span aria-hidden className="grid w-10 shrink-0 place-items-center border-r border-line pt-0.5 text-soft italic">fx</span>
            <p className="min-w-0 truncate px-3 pt-1.5 leading-tight">
              <strong className="font-semibold text-up">{playing ? "Your call" : sheets[active].name}</strong>
              <span className="pl-3 text-soft">{playing ? "Read two charts before you see my results" : sheets[active].line}</span>
            </p>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-4 text-[0.95rem] lg:gap-5">
            <button type="button" aria-pressed={marketing} onClick={() => setMarketing(!marketing)} className="flex items-center gap-2 py-2">
              <span aria-hidden className={`relative h-4 w-7 border transition-colors ${marketing ? "border-down bg-down" : "border-[#4b6459]"}`}>
                <span className={`absolute top-0.5 size-2.5 bg-text transition-[left] ${marketing ? "left-3.5" : "left-0.5"}`} />
              </span>
              <span className="pt-0.5">Marketing<span className="max-sm:sr-only"> notes</span></span>
            </button>
            <a href={person.resume} target="_blank" className="pt-0.5 font-semibold text-up underline underline-offset-4">Résumé</a>
          </div>
        </div>
        <div aria-hidden className="hidden h-6 border-t border-line bg-panel text-xs text-soft lg:flex">
          <span className="w-(--gutter) shrink-0 border-r border-line" />
          <div ref={letters} className="grid grow grid-cols-12">
            {[...LETTERS].map((l) => <span key={l} className="grid place-items-center border-r border-line transition-colors duration-150 data-on:bg-up data-on:font-semibold data-on:text-[#06110d]">{l}</span>)}
          </div>
        </div>
      </header>

      <main ref={main} className="relative z-10 pt-14 pb-10 lg:mt-20 lg:pt-0 lg:pl-(--gutter)">
        <div ref={gutter} aria-hidden className="rows absolute inset-y-0 left-0 z-20 hidden w-(--gutter) overflow-hidden border-r border-line bg-panel text-xs text-soft lg:block [&>[data-on]]:bg-up [&>[data-on]]:text-[#06110d]">
          {Array.from({ length: rows }, (_, i) => <i key={i} />)}
        </div>
        {children}
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 flex h-10 border-t border-line bg-panel">
      <nav ref={strip} aria-label="Sections" className="relative flex min-w-0 grow overflow-x-auto text-[0.95rem] [scrollbar-width:none]">
        {sheets.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === i ? "true" : undefined} className={`grid shrink-0 place-items-center border-r border-line px-4 pt-0.5 transition-colors lg:px-3.5 ${active === i ? "bg-ground font-semibold text-up shadow-[inset_0_3px_0_var(--color-up)]" : "text-soft hover:text-text"}`}>
            {s.name}
          </a>
        ))}
      </nav>
      <Progress active={active} onActive={setActive} />
      </div>
    </>
  );
}
