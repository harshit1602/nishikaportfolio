import type { Metadata } from "next";
import Link from "next/link";
import { auditWork, certifications, education, person } from "@/content/profile";

export const metadata: Metadata = {
  title: "Résumé: equity research and audit internships",
  description: "Résumé of Nishika Kansal: PGDM at IMT Ghaziabad, CFA Program Level I passed, NISM Series XV and VIII cleared, audit internship at CRA & Associates.",
  alternates: { canonical: "/resume" },
};

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-5 grid gap-x-8 border-t-2 border-[#111c18] pt-2 sm:grid-cols-[9rem_1fr] print:mt-3.5 print:grid-cols-[9rem_1fr]">
    <h2 className="text-lg">{title}</h2>
    <div className="space-y-2">{children}</div>
  </section>
);
const Row = ({ a, b, children }: { a: string; b: string; children?: React.ReactNode }) => (
  <div className="break-inside-avoid">
    <p className="flex justify-between gap-6"><strong className="font-semibold">{a}</strong><span className="shrink-0">{b}</span></p>
    {children}
  </div>
);

/** The printable résumé. public/Nishika-Kansal-Resume.pdf is this page saved as a PDF. */
export default function Resume() {
  return (
    <div className="min-h-svh bg-white text-[#111c18] [color-scheme:light]">
      <main className="mx-auto max-w-[52rem] px-6 py-12 text-[0.95rem] leading-snug print:max-w-none print:p-0 print:text-[10pt]">
        <Link href="/" className="mb-6 inline-block underline underline-offset-4 print:hidden">Back to the portfolio</Link>
        <h1 className="text-4xl">{person.name}</h1>
        <p className="mt-2">{person.email} &nbsp; linkedin.com/in/nishika-kansal-b3a041288</p>
        <p className="mt-2 max-w-2xl">PGDM student seeking a 2027 summer internship in equity research. Experience in audit and stock analysis.</p>

        <Block title="Education">
          {education.map((e) => <Row key={e.course} a={e.course} b={e.year}><p className="flex justify-between gap-6"><span>{e.place}</span><span>{e.score}</span></p></Row>)}
        </Block>
        <Block title="Internships">
          <Row a="CRA & Associates" b="February to June 2026">
            <ul className="list-disc pl-5">{auditWork.map((w) => <li key={w.title}>{w.detail}</li>)}</ul>
          </Row>
          <Row a="Stocnerv Learning Private Limited" b="July to September 2023">
            <ul className="list-disc pl-5"><li>Analysed companies&rsquo; financial statements.</li><li>Applied technical indicators to predict price movements.</li></ul>
          </Row>
        </Block>
        <Block title="Projects">
          <Row a="Predicting Stock Price Movements" b="3 months"><p>Used technical and fundamental analysis to predict the direction of prices over the next two months. 28 of 40 calls were right (70%), with an average return of 7.96%.</p></Row>
          <Row a="Comparative Analysis of Finnifty Stocks" b="3 months"><p>Compared the financial performance and operating efficiency of HDFC, ICICI and IDFC using liquidity, efficiency, leverage and coverage ratios. HDFC and ICICI outperformed IDFC on most measures.</p></Row>
        </Block>
        <Block title="Certifications">
          {certifications.map((c) => <Row key={c.title} a={c.title} b={c.year}><p>{c.by}{c.id ? `. ID ${c.id}` : ""}</p></Row>)}
        </Block>
        <Block title="Conferences">
          <Row a="2nd International Conference on Business and Management" b="January 2023"><p>Delhi Technological University. Led the research team whose paper was selected and presented.</p></Row>
          <Row a="ICSSR-sponsored national conference" b="August 2022"><p>Gautam Buddha University. Presenter.</p></Row>
        </Block>
        <Block title="Skills">
          <p>Equity research, presentation, Advanced Excel, Microsoft Office (intermediate), MySQL</p>
        </Block>
      </main>
    </div>
  );
}
