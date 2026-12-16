import { person } from "@/content/profile";

const quotes = [
  ["CFA PROGRAM", "Level I passed", "2025"], ["BBA", "90%", "2024"], ["PRICE CALLS", "28 of 40 right", "70%"], ["AVG RETURN", "7.96%", "Research project"],
  ["NISM XV", "Research Analyst", "Cleared 2023"], ["NISM VIII", "Equity Derivatives", "Cleared 2024"], ["AUDIT", "CRA & Associates", "2026"], ["PGDM", "IMT Ghaziabad", "2026-28"],
];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-6rem)] flex-col lg:min-h-[calc(100svh-7.5rem)]">
      <div className="flex grow flex-col px-(--side) pt-10 pb-8 lg:pt-[7svh]">
        <h1 className="text-[clamp(3.1rem,8.2vw,8.6rem)] leading-[0.92] font-bold tracking-[-0.035em]">Nishika{" "}<br />Kansal</h1>
        <p className="mt-6 max-w-[21ch] text-[clamp(1.35rem,2vw,2rem)] leading-tight font-medium lg:mt-8">
          I read the market, and I&rsquo;ve worked on the audits behind the numbers.
        </p>
        <p className="mt-4 max-w-md text-soft">
          PGDM student at IMT Ghaziabad, looking for a 2027 summer internship in equity research.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn" href="#projects">See my results</a>
          <a className="btn quiet" href={person.resume} target="_blank">View résumé</a>
        </div>
      </div>
      <div className="overflow-hidden border-y border-line bg-ground/85">
        <ul className="sr-only">{quotes.map((q) => <li key={q[0]}>{q.join(", ")}</li>)}</ul>
        <div aria-hidden className="ticker text-[0.95rem]">
          {[...quotes, ...quotes].map(([k, v, n], i) => (
            <span key={i} className="flex items-baseline gap-2.5 border-r border-line px-6 pt-2.5 pb-2 whitespace-nowrap">
              <span className="font-semibold">{k}</span>
              <span className="text-up"><svg viewBox="0 0 10 9" className="mr-1.5 inline-block w-2.5 align-baseline"><path d="M5 0l5 9H0z" fill="currentColor" /></svg>{v}</span>
              <span className="text-soft">{n}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
