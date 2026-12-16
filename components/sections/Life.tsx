"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { photos } from "@/content/profile";
import { clamp } from "@/lib/store";

const N = photos.length;

/** Endless photo carousel: three copies of the set sit side by side and the view stays in the middle one.
 *  Swipe, drag, arrow keys or buttons. It moves on by itself until someone takes over. */
export function Life() {
  const reel = useRef<HTMLUListElement>(null);
  const taken = useRef(false);
  const count = useRef<HTMLSpanElement>(null);

  const centre = useCallback((i: number, behavior: ScrollBehavior = "smooth") => {
    const box = reel.current!;
    const el = box.children[clamp(i, 0, N * 3 - 1)] as HTMLElement;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior });
  }, []);
  const nearest = useCallback(() => {
    const box = reel.current!;
    const mid = box.scrollLeft + box.clientWidth / 2;
    let best = 0;
    let gap = Infinity;
    [...box.children].forEach((c, i) => {
      const d = Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).offsetWidth / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    return best;
  }, []);
  const step = (by: number) => { taken.current = true; centre(nearest() + by); };

  useEffect(() => {
    const box = reel.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let held = false;
    const pose = () => {
      raf = 0;
      const mid = box.scrollLeft + box.clientWidth / 2;
      for (const c of box.children) {
        const el = c as HTMLElement;
        const d = clamp((el.offsetLeft + el.offsetWidth / 2 - mid) / el.offsetWidth, -3, 3);
        const away = Math.min(1, Math.abs(d));
        const card = el.firstElementChild as HTMLElement;
        el.style.zIndex = String(10 - Math.round(Math.abs(d) * 2));
        card.style.transform = calm ? "" : `perspective(1100px) translateX(${-d * 9}%) translateZ(${-away * 90 - Math.abs(d) * 30}px) rotateY(${clamp(d, -1, 1) * -24}deg)`;
        card.style.filter = `brightness(${1 - away * 0.5})`;
      }
      if (count.current) count.current.textContent = `${(nearest() % N) + 1} / ${N}`;
    };
    const recentre = () => {
      const i = nearest();
      if (!held && (i < N || i >= N * 2)) centre(N + (i % N), "instant");
    };
    const onScroll = () => { raf ||= requestAnimationFrame(pose); };
    centre(N, "instant");
    pose();
    box.addEventListener("scroll", onScroll, { passive: true });
    box.addEventListener("scrollend", recentre);
    addEventListener("resize", onScroll);

    // Mouse drag
    let from = 0;
    let start = 0;
    const down = (e: PointerEvent) => {
      taken.current = true;
      if (e.pointerType !== "mouse") return;
      held = true; from = e.clientX; start = box.scrollLeft;
      box.dataset.drag = "";
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => { if (held) box.scrollLeft = start - (e.clientX - from) * 1.2; };
    const up = () => {
      if (!held) return;
      held = false;
      const target = nearest();
      centre(target);
      setTimeout(() => delete box.dataset.drag, 450);
    };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);

    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.5 });
    io.observe(box);
    const timer = calm ? 0 : window.setInterval(() => { if (visible && !taken.current && !document.hidden) centre(nearest() + 1); }, 3200);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      io.disconnect();
      box.removeEventListener("scroll", onScroll);
      box.removeEventListener("scrollend", recentre);
      removeEventListener("resize", onScroll);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, [centre, nearest]);

  return (
    <section id="life" aria-roledescription="carousel" aria-label="Photos from outside work" className="relative border-t border-line py-14 lg:py-20">
      <h2 className="px-(--side) text-center text-[clamp(1.9rem,2.9vw,2.9rem)]">When the market closes</h2>
      <ul
        ref={reel} tabIndex={0} aria-label="Photos"
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } }}
        className="reel relative flex cursor-grab overflow-x-auto overflow-y-hidden py-6 select-none"
      >
        {[0, 1, 2].flatMap((set) => photos.map((p) => (
          <li key={p.file + set} aria-hidden={set !== 1 || undefined} className="relative">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-panel">
              <Image src={`/interests/${p.file}.webp`} alt={p.alt} fill sizes="(min-width: 31rem) 21rem, 68vw" draggable={false} className="object-cover" />
            </div>
          </li>
        )))}
      </ul>
      <div className="mt-5 flex items-center justify-center gap-6">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="btn quiet !px-4"><svg viewBox="0 0 20 14" className="w-5"><path d="M8 1L2 7l6 6M2 7h17" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
        <span ref={count} className="w-16 text-center">1 / {N}</span>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className="btn quiet !px-4"><svg viewBox="0 0 20 14" className="w-5"><path d="M12 1l6 6-6 6m6-6H1" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
      </div>
    </section>
  );
}
