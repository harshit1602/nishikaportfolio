import Link from "next/link";
import type { Metadata } from "next";
import { person } from "@/content/profile";
import { jsonLd, personId, siteUrl, studies, updated } from "@/lib/site";

// A page that sets its own openGraph loses the site-wide share image, so name it again
const shareImage = { url: "/opengraph-image.png", alt: "Nishika Kansal, equity research candidate, beside a candlestick chart on a spreadsheet" };

export const studyMetadata = (i: number): Metadata => {
  const s = studies[i];
  return {
    title: s.name,
    description: s.description,
    alternates: { canonical: s.path },
    openGraph: { title: s.name, description: s.description, url: s.path, type: "article", siteName: person.name, locale: "en_IN", authors: [person.name], images: [shareImage] },
  };
};

/** A plain, fast reading page for one project. No 3D, so it loads at once from a search result. */
export function CaseStudy({ index, title, lead, children }: { index: number; title: string; lead: string; children: React.ReactNode }) {
  const s = studies[index];
  const other = studies[1 - index];
  const url = siteUrl + s.path;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: title, description: s.description, url, mainEntityOfPage: url, inLanguage: "en-IN", datePublished: "2026-12-23", dateModified: updated, image: `${siteUrl}/opengraph-image.png`, author: { "@type": "Person", "@id": personId, name: person.name, url: siteUrl } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: person.name, item: siteUrl }, { "@type": "ListItem", position: 2, name: s.name, item: url }] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <header className="border-b border-line">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-6 px-5">
          <Link href="/" className="pt-0.5 font-semibold tracking-tight [font-stretch:112%] sm:text-lg">{person.name}</Link>
          <Link href="/#projects" className="pt-0.5 text-up underline underline-offset-4">All projects</Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 pt-14 pb-20 lg:pt-24">
        <h1 className="max-w-4xl text-[clamp(2.3rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.03em]">{title}</h1>
        <p className="mt-7 max-w-2xl text-xl leading-normal text-soft">{lead}</p>
        <article className="study mt-12 lg:mt-16">{children}</article>
        <aside className="mt-20 border-t border-line pt-10">
          <h2 className="max-w-2xl text-3xl">I&rsquo;m looking for a 2027 summer internship in equity research</h2>
          <p className="mt-4 max-w-2xl text-soft">I&rsquo;m Nishika Kansal, a PGDM student at IMT Ghaziabad. I&rsquo;ve passed Level I of the CFA Program and cleared NISM Series XV: Research Analyst.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn" href={`mailto:${person.email}?subject=Summer%20internship%202027`}>Email me</a>
            <Link className="btn quiet" href="/">See my portfolio</Link>
          </div>
          <p className="mt-10">Next project: <Link href={other.path} className="text-up underline underline-offset-4">{other.short}</Link></p>
        </aside>
      </main>
    </>
  );
}
