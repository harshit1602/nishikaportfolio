"use client";

import { Section } from "@/components/frame/Section";
import { useSite } from "@/components/frame/SiteState";
import { roleIds, roles } from "@/content/roles";

const stats = [
  ["Studying", "PGDM, Dual Country Programme, IMT Ghaziabad"],
  ["Looking for", "2027 summer internship, equity research"],
  ["Professional exams", "CFA Program Level I, NISM Series VIII and XV"],
  ["Work experience", "Audit at CRA & Associates, research at Stocnerv"],
  ["Best project result", "28 of 40 price calls right"],
];

export function About() {
  const { role, setRole } = useSite();
  return (
    <Section id="about" title="About" intro="I’m a finance student at IMT Ghaziabad. I started with charts and stock prices, then joined an audit team and saw how the numbers get checked." note="about">
      <div className="grid gap-10 xl:grid-cols-2 xl:gap-8">
        <div>
          <h3 className="text-xl">Key statistics</h3>
          <table className="grid-table mt-4">
            <tbody>
              {stats.map(([k, v]) => <tr key={k}><th scope="row" className="w-2/5 font-normal text-soft">{k}</th><td className="font-medium">{v}</td></tr>)}
            </tbody>
          </table>
        </div>
        <fieldset>
          <legend className="text-xl font-semibold tracking-tight [font-stretch:112%]">What are you hiring for?</legend>
          <div className="mt-4 grid grid-cols-3 border border-line bg-panel">
            {roleIds.map((id) => (
              <label key={id} className={`relative grid cursor-pointer place-items-center border-r border-line px-2 pt-3 pb-2.5 text-center leading-tight transition-colors last:border-r-0 has-focus-visible:outline-2 ${role === id ? "bg-up font-semibold text-[#06110d]" : "text-soft hover:text-text"}`}>
                <input type="radio" name="role" checked={role === id} onChange={() => setRole(id)} className="absolute inset-0 cursor-pointer opacity-0" />
                {roles[id].label}
              </label>
            ))}
          </div>
          <div aria-live="polite" className="border border-t-0 border-line bg-panel px-5 pt-5 pb-4">
            <p className="text-lg leading-snug font-medium">{roles[role].need}</p>
            <ul className="mt-4">
              {roles[role].proof.map((p) => (
                <li key={p} className="flex gap-3 border-t border-line py-2.5 leading-snug">
                  <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 size-4 shrink-0"><path d="M2 9l4 4 8-11" fill="none" stroke="var(--color-up)" strokeWidth="2.2" /></svg>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </fieldset>
      </div>
    </Section>
  );
}
