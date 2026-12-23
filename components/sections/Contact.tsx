"use client";

import Link from "next/link";
import { useState } from "react";
import { Section } from "@/components/frame/Section";
import { person } from "@/content/profile";
import { studies } from "@/lib/site";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the address is on screen to copy by hand */ }
  };
  return (
    <Section id="contact" title="Contact" intro="The fastest way to reach me is email." note="contact">
      <div className="flex min-h-[52svh] flex-col justify-between gap-14">
        <div>
          <p className="max-w-[19ch] text-[clamp(2rem,4.3vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] [font-stretch:112%]">Hiring equity research interns for summer 2027? Let&rsquo;s talk.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn" href={`mailto:${person.email}?subject=Summer%20internship%202027`}>Email me</a>
            <a className="btn quiet" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn quiet" href={person.resume} target="_blank">View résumé</a>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-4">
            {person.email}
            <button type="button" onClick={copy} className="py-1 text-up underline underline-offset-4">{copied ? "Copied" : "Copy address"}</button>
          </p>
        </div>
        <footer className="flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem] text-soft">
          <span>{person.name}, 2026</span>
          {studies.map((s) => <Link key={s.path} href={s.path} className="underline underline-offset-4 hover:text-text">{s.short}</Link>)}
          <Link href="/resume" className="underline underline-offset-4 hover:text-text">Résumé as a web page</Link>
        </footer>
      </div>
    </Section>
  );
}
