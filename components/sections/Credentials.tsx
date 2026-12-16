import { Section } from "@/components/frame/Section";
import { certifications, education } from "@/content/profile";

const N = certifications.length;

/** Certificates pile up as you scroll. Each keeps its title strip showing, so the finished stack is a readable list. */
export function Credentials() {
  return (
    <Section id="credentials" title="Credentials" intro="Five exams and certificates, then four qualifications. IDs are shown where I have them." note="credentials" layout="flip">
      <h3 className="text-xl">Certifications</h3>
      <ul className="stack mt-4 flex flex-col">
        {certifications.map((c, i) => (
          <li key={c.title} className="sticky border border-[#3a5549] shadow-[0_-14px_30px_rgb(0_0_0/0.35)]" style={{ "--i": i, "--left": N - 1 - i, background: `color-mix(in srgb, #1d5238 ${i * 20}%, var(--color-panel))` } as React.CSSProperties}>
            <div className="flex h-(--strip) items-center justify-between gap-4 border-b border-[#3a5549] px-5 pt-0.5 lg:px-7">
              <h4 className="text-lg leading-tight font-semibold lg:text-xl">{c.title}</h4>
              <span className="shrink-0 text-lg">{c.year}</span>
            </div>
            <div className="flex h-40 flex-col justify-between overflow-hidden px-5 py-5 lg:h-48 lg:px-7 lg:py-6">
              <p className="text-lg text-[#c3d3ca]">{c.by}</p>
              <div className="flex items-end justify-between gap-6">
                <p className="text-[0.95rem] leading-snug break-all text-[#c3d3ca]">{c.id ? `ID ${c.id}` : ""}</p>
                <span aria-hidden className="-mb-9 shrink-0 text-[7rem] leading-none font-bold tracking-[-0.05em] text-text/10 [font-stretch:112%] lg:-mb-12 lg:text-[10rem]">{i + 1}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <h3 className="mt-16 text-xl">Education</h3>
      <ul className="mt-4">
        {education.map((e) => (
          <li key={e.course} className="grid grid-cols-[1fr_auto] items-center gap-x-6 border-t border-line py-4 leading-snug last:border-b">
            <p><strong className="text-lg font-semibold">{e.course}</strong><span className="block text-soft">{e.place}, {e.year}</span></p>
            <p className={e.score.includes("%") ? "text-3xl font-semibold tracking-tight text-up [font-stretch:112%] lg:text-5xl" : "text-soft"}>{e.score}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
