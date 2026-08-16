import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";
import { whatIBring } from "@/data/capabilities";

export default function WhatIBring() {
  return (
    <section className="border-b border-edge bg-surface py-20 sm:py-24">
      <div className="section-shell">
        <FadeContent>
          <SectionHeading
            eyebrow="Recruiter snapshot"
            title="What I Bring"
            description="A practical combination of administration, systems knowledge and client-facing communication."
          />
        </FadeContent>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {whatIBring.map((item, index) => (
            <FadeContent key={item.title} delay={index * 80}>
              <SpotlightCard className="h-full p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
