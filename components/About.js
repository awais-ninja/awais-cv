import { aboutCapabilityCards } from "@/data/capabilities";
import BorderGlow from "@/components/react-bits/BorderGlow";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section id="about" className="border-b border-edge py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Professional summary"
          title="A multidisciplinary professional bridging business operations and technology."
        />

        <FadeContent className="mt-8 max-w-3xl" delay={80}>
          <p className="text-base leading-8 text-muted sm:text-lg">
            I am a multi-skilled professional with more than five years of
            experience across office administration, digital operations, IT
            support, digital marketing and client services. My work has included
            supporting the day-to-day operations of accountancy practices and
            small businesses, managing client communications, maintaining
            records and workflows, coordinating administrative activities,
            supporting recruitment and onboarding, managing websites and digital
            campaigns, and providing first-line IT support.
          </p>
        </FadeContent>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {aboutCapabilityCards.map((card, index) => (
            <FadeContent key={card.title} delay={index * 70}>
              <BorderGlow>
                <SpotlightCard className="h-full border-0 p-6">
                  <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{card.text}</p>
                </SpotlightCard>
              </BorderGlow>
            </FadeContent>
          ))}
        </div>

        <FadeContent className="mt-10 max-w-3xl space-y-5 text-base leading-8 text-muted">
          <p>
            I have hands-on experience with Microsoft 365, Google Workspace,
            Notion, HubSpot CRM, WordPress, Mailchimp, Brevo and a range of
            business, marketing and digital systems.
          </p>
          <p>
            Alongside my office, digital and technical experience, I have also
            worked as a Security Officer across UK client sites, carrying out
            access control, site patrols, visitor and contractor management,
            incident reporting, site monitoring and health and safety
            responsibilities.
          </p>
          <p>
            I hold an MSc in Project Management from De Montfort University,
            Leicester, together with a BSc (Hons) in Computer Science. This
            combined business, project management and technical background
            allows me to understand operational requirements as well as the
            systems and processes used to support them.
          </p>
        </FadeContent>
      </div>
    </section>
  );
}
