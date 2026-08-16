import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Projects from "@/components/Projects";
import RecruiterCta from "@/components/RecruiterCta";
import Skills from "@/components/Skills";
import WhatIBring from "@/components/WhatIBring";
import { hasCvPdf, hasProfileImage } from "@/lib/assets";

export default function Home() {
  const cvAvailable = hasCvPdf();
  const profileAvailable = hasProfileImage();

  return (
    <main id="main">
      <Hero cvAvailable={cvAvailable} profileAvailable={profileAvailable} />
      <Highlights />
      <About />
      <WhatIBring />
      <Capabilities />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
      <RecruiterCta cvAvailable={cvAvailable} />
    </main>
  );
}
