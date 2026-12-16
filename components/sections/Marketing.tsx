"use client";

import { Reveal, Section } from "@/components/frame/Section";
import { useSite } from "@/components/frame/SiteState";
import { aida, mix, positioningMap, retention, stp, swot } from "@/content/marketing";

const Part = ({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) => (
  <div>
    <h3 className="text-2xl">{title}</h3>
    <p className="mt-2 max-w-xl text-soft">{lead}</p>
    <div className="mt-5">{children}</div>
  </div>
);

export function Marketing() {
  const { marketing, setMarketing } = useSite();
  return (
    <Section id="marketing" title="Marketing plan" intro="I planned this site as a marketing assignment. The product is a candidate, and the customer is a recruiter with very little time.">
      <div className="grid grid-cols-1 gap-16">
        <Part title="Segmentation, targeting, positioning" lead="Who the site is for, who comes first, and what they should remember.">
          <div className="grid border border-line bg-panel lg:grid-cols-3">
            {stp.map((s) => (
              <div key={s.step} className="border-b border-line px-5 pt-4 pb-5 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0">
                <p className="text-up">{s.step}</p>
                <p className="mt-1 text-lg leading-snug font-semibold">{s.lead}</p>
                <ul className="mt-3 grid gap-2 leading-snug text-soft">{s.points.map((p) => <li key={p} className="border-t border-line pt-2">{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </Part>

        <Part title="Positioning map" lead="Most candidates are strong on one side. The open space is the corner that combines both.">
          <Reveal className="border border-line bg-panel p-5 pl-12 lg:p-8 lg:pl-16">
            <figure>
              <div className="relative h-80 border-b border-l border-[#4b6459] lg:h-96">
                <span aria-hidden className="absolute inset-y-0 left-1/2 border-l border-dashed border-line" />
                <span aria-hidden className="absolute inset-x-0 top-1/2 border-t border-dashed border-line" />
                <span className="absolute top-1/2 -left-7 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[0.95rem] whitespace-nowrap text-soft lg:-left-8">Market knowledge</span>
                {positioningMap.map((d, i) => (
                  <div key={d.name} className="absolute" style={{ left: `${d.x}%`, bottom: `${d.y}%` }}>
                    <span aria-hidden className={`mark absolute -translate-x-1/2 -translate-y-1/2 ${d.self ? "size-7 bg-up" : "size-4 bg-[#6d857a]"}`} style={{ "--i": i } as React.CSSProperties} />
                    <span className={`absolute top-5 left-0 w-28 -translate-x-1/2 text-center leading-tight lg:w-44 ${d.self ? "text-xl font-semibold text-up" : "text-[0.95rem] text-soft"}`}>{d.name}</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center text-[0.95rem] text-soft">Audit and accounting practice</p>
              <figcaption className="mt-4 text-[0.95rem] text-soft">Positions are my own judgement, not survey data.</figcaption>
            </figure>
          </Reveal>
        </Part>

        <Part title="AIDA funnel" lead="The order of the page follows the recruiter's decision, from first glance to first email.">
          <Reveal as="ul" className="grid gap-1.5">
            {aida.map((a, i) => (
              <li key={a.stage} className="grid items-center gap-x-6 gap-y-1 lg:grid-cols-[1fr_1.15fr]">
                <a href={`#${a.id}`} className="wide mx-auto grid h-16 place-items-center bg-[#1d5238] text-center leading-tight transition-colors hover:bg-[#27704c]" style={{ width: `${100 - i * 17}%`, "--i": i } as React.CSSProperties}>
                  <span><strong className="block text-lg font-semibold">{a.stage}</strong></span>
                </a>
                <p className="pb-3 leading-snug max-lg:text-center lg:pb-0">{a.job}.<span className="block text-soft">Seen in {a.where}</span></p>
              </li>
            ))}
          </Reveal>
        </Part>

        <Part title="Keeping attention" lead="A funnel only works if people stay in it. Four ideas from consumer behaviour keep them scrolling.">
          <ul className="grid border border-line bg-panel sm:grid-cols-2">
            {retention.map((r, i) => (
              <li key={r.idea} className={`border-line px-5 pt-4 pb-5 leading-snug ${i < 3 ? "border-b" : ""} ${i === 2 ? "sm:border-b-0" : ""} ${i % 2 === 0 ? "sm:border-r" : ""}`}>
                <strong className="text-lg font-semibold">{r.idea}</strong>
                <p className="mt-1.5 text-soft">{r.text}</p>
                <a href={`#${r.id}`} className="mt-3 inline-block text-up underline underline-offset-4">See it: {r.where}</a>
              </li>
            ))}
          </ul>
        </Part>

        <Part title="Marketing mix" lead="The 4 Ps, applied to a person instead of a packaged product.">
          <div className="overflow-x-auto">
            <table className="grid-table min-w-[38rem]">
              <thead><tr><th className="w-32">Element</th><th>What it means here</th><th>Decision</th></tr></thead>
              <tbody>{mix.map((m) => <tr key={m.p}><th scope="row" className="font-semibold">{m.p}</th><td className="text-soft">{m.means}</td><td>{m.decision}</td></tr>)}</tbody>
            </table>
          </div>
        </Part>

        <Part title="SWOT" lead="The starting position that shaped the plan.">
          <dl className="grid border border-line bg-panel sm:grid-cols-2">
            {swot.map((s, i) => (
              <div key={s.k} className={`border-line px-5 pt-4 pb-5 ${i < 3 ? "border-b" : ""} ${i === 2 ? "sm:border-b-0" : ""} ${i % 2 === 0 ? "sm:border-r" : ""}`}>
                <dt className={`text-lg font-semibold ${i % 2 === 0 ? "text-up" : "text-down"}`}>{s.k}</dt>
                <dd className="mt-1.5 leading-snug">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Part>

        <div className="flex flex-wrap items-center justify-between gap-5 border border-line bg-panel px-5 py-5">
          <p className="max-w-md leading-snug">The other sections carry a note naming the concept they use. Open them all and read the page again.</p>
          <button type="button" className="btn" onClick={() => setMarketing(!marketing)}>{marketing ? "Close all notes" : "Open all notes"}</button>
        </div>
      </div>
    </Section>
  );
}
