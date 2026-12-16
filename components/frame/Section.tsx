"use client";

import { useEffect, useRef, useState } from "react";
import { notes, type NoteId } from "@/content/marketing";
import { useSite } from "./SiteState";

/** Adds the class "in" the first time something scrolls into view, which starts its animation. */
export function Reveal({ children, className = "", as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "ul" | "section" | "article" }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -18% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`${className} ${seen ? "in" : ""}`}>{children}</Tag>;
}

/** An Excel cell comment that names the marketing concept a section uses. */
function Comment({ id }: { id: NoteId }) {
  const { marketing } = useSite();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(marketing), [marketing]);
  const note = notes[id];
  return (
    <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)} className="relative mt-6 max-w-sm border border-line bg-panel text-[0.95rem] leading-snug">
      <summary className="list-none px-4 pt-3 pb-2.5 [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="absolute top-0 right-0 border-t-[11px] border-l-[11px] border-t-down border-l-transparent" />
        <span className="text-soft">Marketing concept</span>
        <strong className="flex items-center justify-between gap-4 font-semibold">{note.concept}
          <svg viewBox="0 0 12 8" aria-hidden className={`w-3 shrink-0 text-soft transition-transform ${open ? "rotate-180" : ""}`}><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </strong>
      </summary>
      <p className="border-t border-line px-4 pt-2.5 pb-3 text-soft">{note.text}</p>
    </details>
  );
}

type Props = { id: string; title: string; intro: string; note?: NoteId; layout?: "split" | "flip" | "wide"; children: React.ReactNode };

/**
 * Every section opens with the same title box, so visitors always know where they are, but the shape changes:
 * split (title left), flip (title right) or wide (title on top, content edge to edge).
 */
export function Section({ id, title, intro, note, layout = "split", children }: Props) {
  if (layout === "wide") {
    return (
      <Reveal as="section" className="relative border-t border-line">
        <div id={id} className="px-(--side) py-16 lg:py-28">
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,20rem)] lg:items-start">
            <h2 className="select justify-self-start whitespace-nowrap text-[clamp(1.9rem,4.6vw,4.6rem)]">{title}</h2>
            <p className="max-w-md text-lg leading-normal text-soft lg:pt-3 lg:text-xl">{intro}</p>
            {note && <div className="-mt-6 lg:mt-[-0.9rem]"><Comment id={note} /></div>}
          </div>
          <div className="mt-10 lg:mt-14">{children}</div>
        </div>
      </Reveal>
    );
  }
  const flip = layout === "flip";
  return (
    <Reveal as="section" className="relative border-t border-line">
      <div id={id} className="grid gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className={`pr-(--side) pl-(--side) lg:col-span-4 ${flip ? "lg:order-2 lg:pl-0" : "lg:pr-0"}`}>
          <div className="lg:sticky lg:top-28">
            <h2 className="select whitespace-nowrap text-[clamp(1.9rem,2.8vw,2.9rem)]">{title}</h2>
            <p className="mt-5 max-w-sm text-lg leading-normal text-soft">{intro}</p>
            {note && <Comment id={note} />}
          </div>
        </div>
        <div className="min-w-0 px-(--side) lg:col-span-8">{children}</div>
      </div>
    </Reveal>
  );
}
