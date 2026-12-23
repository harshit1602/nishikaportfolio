"use client";

import { useEffect, useRef, useState } from "react";
import { hasWebGL } from "@/components/three/Backdrop";
import { opening } from "@/lib/opening";
import { clamp, ease, mix } from "@/lib/store";

/**
 * The opening: an empty sheet types =OPEN("Nishika Kansal"), Enter floods it with figures, the figures
 * settle into a candlestick chart, then every cell breaks away and the name lands in the headline.
 * It also covers real loading: the chart holds until the particle scene is ready.
 * Any click, key or scroll skips it. Reduced motion never sees it (see .opening in globals.css).
 */
const PARTS = ['=OPEN("', "Nishika", " ", "Kansal", '")'];
const LENGTH = PARTS.join("").length;
const TYPE = 0.85; // seconds spent typing
const ENTER = 1.05; // Enter is pressed
const CHART = 1.75; // figures become candles
const LEAVE = 2.5; // earliest moment the sheet breaks apart
const PATIENCE = 6; // latest, even if the 3D is still loading
const FLIGHT = 0.95;

const UP = [53, 184, 119];
const DOWN = [240, 101, 79];
const CLOSES = [2, 2.6, 2.2, 3, 3.8, 3.3, 2.7, 3.4, 4.3, 5, 4.6, 4, 4.7, 5.6, 6.3, 5.8, 5.1, 5.5, 6.5, 7.4, 8.1, 7.6, 8.6, 9.6];

const outExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t)));
const inOut = (t: number) => { const c = clamp(t); return c < 0.5 ? 8 * c ** 4 : 1 - (-2 * c + 2) ** 4 / 2; };

type Cell = { x: number; y: number; w: number; h: number; col: number; far: number; rnd: number; up: boolean; part: 0 | 1 | 2 };

function layOut(W: number, H: number): Cell[] {
  // On desktop the cells sit exactly on the page's own columns, split in two
  const wide = W >= 1024;
  const left = wide ? 44 : 0;
  const cols = wide ? 24 : Math.max(8, Math.round(W / 46));
  const w = (W - left) / cols;
  const h = 20;
  const rows = Math.ceil(H / h);
  const reach = Math.hypot(W, H) / 2;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const cells: Cell[] = [];
  const closes = CLOSES.slice(CLOSES.length - cols);
  const low = Math.min(...closes);
  const rowOf = (v: number) => rows * mix(0.8, 0.14, (v - low) / (10 - low));
  for (let c = wide ? -1 : 0; c < cols; c++) {
    const close = closes[Math.max(0, c)];
    const open = c > 0 ? closes[c - 1] : close - 0.6;
    const top = Math.floor(rowOf(Math.max(open, close)));
    const end = Math.max(top + 1, Math.floor(rowOf(Math.min(open, close))));
    const wick = 1 + (Math.abs(c) % 3);
    for (let r = 0; r < rows; r++) {
      const x = c < 0 ? 0 : left + c * w;
      const cw = c < 0 ? left : w;
      const y = r * h;
      const inBody = c >= 0 && r >= top && r <= end;
      const inWick = c >= 0 && !inBody && r >= top - wick && r <= end + wick;
      cells.push({ x, y, w: cw, h, col: Math.max(0, c) / cols, far: Math.hypot(x + cw / 2 - W / 2, y + h / 2 - H / 2) / reach, rnd: rnd(), up: inBody || inWick ? close >= open : rnd() > 0.38, part: inBody ? 1 : inWick ? 2 : 0 });
    }
  }
  return cells;
}

export function Opening() {
  const [done, setDone] = useState(() => opening.played);
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (opening.played) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      opening.revealed = opening.played = true;
      setDone(true);
      return;
    }
    const el = root.current!;
    const ctx = canvas.current!.getContext("2d")!;
    const bits = [...box.current!.querySelectorAll<HTMLElement>("[data-bit]")];
    const words = [bits[1], bits[3]];
    const title = document.querySelector<HTMLElement>("#top h1");
    const lines = title ? [...title.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim()) : [];
    const rest = title ? ([...title.parentElement!.children].filter((n) => n !== title) as HTMLElement[]) : [];
    /** Headline and intro stay hidden until the name has landed; null hands them back to the page. */
    const showIntro = (p: number | null) => {
      if (title) title.style.opacity = p === null ? "" : "0";
      rest.forEach((n, i) => {
        const q = p === null ? 1 : ease(p * 1.6 - i * 0.2);
        n.style.opacity = q === 1 ? "" : String(q);
        n.style.transform = q === 1 ? "" : `translateY(${(1 - q) * 18}px)`;
      });
    };
    const family = getComputedStyle(document.body).fontFamily;
    const figures = Array.from({ length: 97 }, (_, i) => (((i * 37) % 97) / 97) * 4.8 + 0.02);

    let W = 0, H = 0;
    let cells: Cell[] = [];
    const fit = () => {
      W = innerWidth; H = innerHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.current!.width = W * dpr;
      canvas.current!.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cells = layOut(W, H);
    };
    fit();
    el.style.animation = "none"; // scripts are running, so the CSS safety net can stand down
    el.style.background = "none";
    showIntro(0);
    opening.revealed = false;

    let raf = 0, last = 0, t = 0, leave = Infinity, typed = -1;
    let home: DOMRect[] | null = null;

    const type = (n: number) => {
      if (n === typed) return;
      typed = n;
      let left = n;
      bits.forEach((b, i) => { b.textContent = PARTS[i].slice(0, Math.max(0, left)); left -= PARTS[i].length; });
    };

    const drawSheet = () => {
      ctx.clearRect(0, 0, W, H);
      const small = W < 1024;
      ctx.font = `500 ${small ? 10 : 11}px ${family}`;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const since = t - ENTER;
      const out = t - leave;
      for (const c of cells) {
        const gone = out > 0 ? clamp((out - c.far * 0.42 - c.rnd * 0.2) / 0.42) : 0;
        if (gone >= 1) continue;
        const [r, g, b] = c.up ? UP : DOWN;
        const age = since - c.far * 0.6 - c.rnd * 0.06;
        const chart = ease((t - CHART - c.col * 0.4 - c.rnd * 0.08) / 0.28);

        if (gone > 0) {
          // The cell shrinks to a bright square, like the particles behind it
          const s = (1 - gone) ** 2;
          const w = mix(3, c.w, s), h = mix(3, c.h, s);
          const rise = gone * gone * (30 + c.rnd * 90);
          const x = c.x + c.w / 2 + (c.x + c.w / 2 - W / 2) * gone * 0.12;
          const y = c.y + c.h / 2 - rise;
          const lit = c.part === 1 ? 1 : Math.min(1, gone * 2.2) * 0.6;
          ctx.fillStyle = `rgba(${mix(12, r, lit)},${mix(21, g, lit)},${mix(19, b, lit)},${1 - gone ** 3})`;
          ctx.fillRect(x - w / 2, y - h / 2, w, h);
          continue;
        }

        ctx.fillStyle = "#0c1513";
        ctx.fillRect(c.x - 0.5, c.y - 0.5, c.w + 1, c.h + 1);
        ctx.fillStyle = "rgba(42,61,54,0.5)";
        ctx.fillRect(c.x, c.y, 1, c.h);
        ctx.fillRect(c.x, c.y, c.w, 1);
        if (age <= 0) continue;

        const flash = Math.exp(-age * 5);
        const heat = (0.07 + c.rnd * c.rnd * 0.42) * (1 - chart * 0.82);
        ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, heat + flash * 0.85)})`;
        ctx.fillRect(c.x + 1, c.y + 1, c.w - 1, c.h - 1);
        if (c.part && chart > 0) {
          ctx.fillStyle = `rgba(${r},${g},${b},${chart})`;
          if (c.part === 1) ctx.fillRect(c.x + c.w * 0.14, c.y, c.w * 0.72, c.h + 0.5);
          else ctx.fillRect(c.x + c.w / 2 - 1, c.y + c.h * (1 - chart) * 0.5, 2, c.h * chart + 0.5);
        }
        const roll = Math.floor(c.rnd * 97 + (age < 0.7 ? age * 22 : 15 + age * 2.5));
        const show = (c.part ? 1 - chart : 1 - chart * 0.72) * Math.min(1, age * 8);
        if (show > 0.02 && c.w > 30) {
          ctx.fillStyle = `rgba(232,238,233,${(0.42 + flash * 0.5) * show})`;
          ctx.fillText((c.up ? "+" : "\u2212") + figures[roll % 97].toFixed(small ? 1 : 2), c.x + c.w - 6, c.y + c.h / 2 + 1);
        }
      }
    };

    const moveName = () => {
      if (t < ENTER) return;
      home ??= words.map((w) => { w.style.transform = "none"; return w.getBoundingClientRect(); });
      const from = home;
      const around = outExpo((t - ENTER) / 0.4);
      bits[0].style.opacity = bits[4].style.opacity = String(1 - around);
      // The formula returns its result: the two words slide to the middle of the cell
      const shift = (W / 2 - (from[0].left + from[1].right) / 2) * around;
      const go = inOut((t - leave) / FLIGHT);
      const atTop = lines.length === 2 && scrollY < innerHeight * 0.5;
      words.forEach((w, i) => {
        let x = shift, y = 0, s = 1;
        if (go > 0 && atTop) {
          const range = document.createRange();
          range.selectNodeContents(lines[i]);
          const to = range.getClientRects()[0];
          const size = to.height / from[i].height;
          const p = inOut((t - leave - i * 0.07) / (FLIGHT - 0.07));
          x = mix(shift, to.left - from[i].left, p);
          y = mix(0, to.top - from[i].top, p);
          s = mix(1, size, p);
        } else if (go > 0) w.style.opacity = String(1 - go);
        w.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      });
      const frame = box.current!.style;
      const press = Math.exp(-(t - ENTER) * 7);
      frame.setProperty("--fill", String(press));
      frame.setProperty("--frame", String(1 - clamp((t - leave) / 0.25)));
    };

    const finish = () => {
      opening.revealed = opening.played = true;
      showIntro(null);
      setDone(true);
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      type(Math.round(clamp((t - 0.12) / (TYPE - 0.12)) * LENGTH));
      if (leave === Infinity && t >= LEAVE && (opening.ready || t > PATIENCE || !hasWebGL())) leave = t;
      if (t >= leave) opening.revealed = true;
      if (caret.current) caret.current.style.opacity = t < ENTER ? "1" : "0";
      drawSheet();
      moveName();
      if (t > leave) showIntro(clamp((t - leave - 0.5) / 0.6));
      if (t - leave > 1.1) finish();
      else raf = requestAnimationFrame(tick);
    };

    const skip = () => {
      if (t >= leave) return;
      t = Math.max(t, LEAVE);
      leave = t;
    };

    let dead = false;
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => { if (!dead) raf = requestAnimationFrame(tick); });
    const refit = () => { fit(); home = null; };
    addEventListener("resize", refit);
    addEventListener("pointerdown", skip);
    addEventListener("keydown", skip);
    addEventListener("wheel", skip, { passive: true });
    addEventListener("touchmove", skip, { passive: true });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      showIntro(null);
      removeEventListener("resize", refit);
      removeEventListener("pointerdown", skip);
      removeEventListener("keydown", skip);
      removeEventListener("wheel", skip);
      removeEventListener("touchmove", skip);
    };
  }, []);

  if (done) return null;
  return (
    <div ref={root} aria-hidden className="opening fixed inset-0 z-50 grid place-items-center overflow-hidden bg-ground">
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <div ref={box} className="opening-box relative px-[0.7em] py-[0.42em] text-[clamp(1.25rem,3.3vw,3.4rem)] leading-normal whitespace-pre">
        {/* An unseen full copy keeps the cell at its final width while the formula is typed */}
        <span className="invisible block h-0"><Formula full /></span>
        <span className="relative block min-h-[1.5em]"><Formula /><span ref={caret} className="opening-caret" /></span>
      </div>
    </div>
  );
}

const Formula = ({ full = false }: { full?: boolean }) => (
  <>
    {PARTS.map((p, i) => (
      <span key={i} data-bit={full ? undefined : i} className={i % 2 ? "opening-word" : i === 2 ? "" : "text-up"}>{full ? p : null}</span>
    ))}
  </>
);
