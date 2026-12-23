"use client";

import { useState } from "react";
import { Section } from "@/components/frame/Section";
import { useSite } from "@/components/frame/SiteState";
import { skillColumns } from "@/content/profile";
import { roles } from "@/content/roles";

const LETTERS = "ABC";

/** Skills as a working spreadsheet: pick a cell and the formula bar shows where the skill comes from. */
export function Skills() {
  const { role } = useSite();
  const [[c, r], setCell] = useState([0, 0]);
  const skill = skillColumns[c].skills[r];

  const onKey = (e: React.KeyboardEvent) => {
    const move = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (!move) return;
    e.preventDefault();
    const nc = Math.min(2, Math.max(0, c + move[0]));
    const nr = Math.min(4, Math.max(0, r + move[1]));
    setCell([nc, nr]);
    document.getElementById(`cell-${nc}-${nr}`)?.focus();
  };

  return (
    <Section id="skills" title="Skills" intro="Equity research, financial analysis and audit skills in a live sheet. Select any cell to see where I learned or used it." note="skills" layout="wide">
      <div className="border border-line bg-panel">
        <div className="flex items-stretch border-b border-line bg-raise">
          <div className="grid w-12 shrink-0 place-items-center border-r border-line pt-0.5 font-semibold lg:w-16">{LETTERS[c]}{r + 1}</div>
          <p aria-live="polite" className="flex min-h-[4.5rem] items-center px-4 py-2 leading-snug lg:min-h-14 lg:text-lg"><span><span className="font-semibold text-up">=</span> {skill.formula}</span></p>
        </div>
        <div role="grid" aria-label="Skills" onKeyDown={onKey} className="skill-grid relative grid grid-cols-[1.75rem_repeat(3,minmax(0,1fr))] lg:grid-cols-[4rem_repeat(3,minmax(0,1fr))]">
          <div role="row" className="contents">
            <span role="columnheader" aria-label="Row" className="border-r border-b border-line bg-raise" />
            {skillColumns.map((col) => <span role="columnheader" key={col.title} className="border-r border-b border-line bg-raise px-2 pt-2.5 pb-2 text-sm leading-tight font-semibold last:border-r-0 lg:px-4 lg:text-base">{col.title}</span>)}
          </div>
          {Array.from({ length: 5 }, (_, row) => (
            <div role="row" key={row} className="contents">
              <span role="rowheader" className="grid place-items-center border-r border-b border-line bg-raise text-sm text-soft">{row + 1}</span>
              {skillColumns.map((col, ci) => {
                const s = col.skills[row];
                const on = c === ci && r === row;
                return (
                  <button
                    key={s.name} id={`cell-${ci}-${row}`} role="gridcell" type="button" aria-selected={on} tabIndex={on ? 0 : -1}
                    onClick={() => setCell([ci, row])} onMouseEnter={() => setCell([ci, row])}
                    className={`!cursor-cell border-r border-b border-line px-1.5 text-left text-[0.84rem] leading-tight transition-colors duration-300 focus-visible:outline-none sm:px-2 sm:text-base lg:px-4 lg:text-[1.0625rem] ${s.roles.includes(role) ? "bg-[#1d5238] font-medium" : "text-soft"}`}
                  >
                    <span className="fill-in" style={{ "--i": ci * 5 + row } as React.CSSProperties}>{s.name}</span>
                  </button>
                );
              })}
            </div>
          ))}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 left-7 lg:left-16">
            <div className="selection" style={{ left: `${(c / 3) * 100}%`, "--row": r } as React.CSSProperties} />
          </div>
        </div>
      </div>
      <p className="mt-3 text-[0.95rem] text-soft"><span aria-hidden className="mr-2 inline-block size-3 border border-up bg-[#1d5238]" />Most relevant to {roles[role].label.toLowerCase()}, the role picked in About.</p>
    </Section>
  );
}
