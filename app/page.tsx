import type { Metadata } from "next";
import { Opening } from "@/components/frame/Opening";
import { SiteState } from "@/components/frame/SiteState";
import { Workbook } from "@/components/frame/Workbook";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Life } from "@/components/sections/Life";
import { Marketing } from "@/components/sections/Marketing";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { YourCall } from "@/components/sections/YourCall";
import { Backdrop } from "@/components/three/Backdrop";
import { certifications, person } from "@/content/profile";
import { jsonLd, personId, siteUrl, updated } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who this page is about, using only facts shown on the page
const data = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#site`, url: siteUrl, name: person.name, inLanguage: "en-IN" },
    {
      "@type": "ProfilePage",
      url: siteUrl,
      name: `${person.name}: equity research and finance portfolio`,
      isPartOf: { "@id": `${siteUrl}/#site` },
      dateModified: updated,
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        url: siteUrl,
        image: `${siteUrl}/interests/viewpoint.webp`,
        email: person.email,
        sameAs: [person.linkedin],
        jobTitle: "PGDM student",
        description: "Finance student at IMT Ghaziabad seeking a 2027 summer internship in equity research, with audit internship experience.",
        affiliation: { "@type": "CollegeOrUniversity", name: "Institute of Management Technology, Ghaziabad", alternateName: "IMT Ghaziabad" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Guru Gobind Singh Indraprastha University" },
        knowsAbout: ["Equity research", "Financial statement analysis", "Ratio analysis", "Technical analysis", "Equity derivatives", "Audit", "Valuation and financial modelling", "Microsoft Excel"],
        hasCredential: certifications.map((x) => ({ "@type": "EducationalOccupationalCredential", name: x.title })),
      },
    },
  ],
};

export default function Page() {
  return (
    <SiteState>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <noscript><style>{".opening{display:none}"}</style></noscript>
      <Opening />
      <Backdrop />
      <Workbook>
        <Hero />
        <About />
        <Journey />
        <Experience />
        <YourCall />
        <Projects />
        <Skills />
        <Credentials />
        <Marketing />
        <Life />
        <Contact />
      </Workbook>
    </SiteState>
  );
}
