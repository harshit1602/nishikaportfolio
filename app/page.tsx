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
import { person } from "@/content/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  email: person.email,
  sameAs: [person.linkedin],
  affiliation: { "@type": "CollegeOrUniversity", name: "IMT Ghaziabad" },
};

export default function Page() {
  return (
    <SiteState>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
