import { skillGroups } from "@/data/skills";
import AnimatedList from "@/components/react-bits/AnimatedList";
import FadeContent from "@/components/react-bits/FadeContent";
import LogoLoop from "@/components/react-bits/LogoLoop";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";

const loopItems = [
  "Microsoft 365",
  "Google Workspace",
  "Notion",
  "HubSpot CRM",
  "WordPress",
  "Mailchimp",
  "Brevo",
  "SEO",
  "IT Support",
  "Project Management",
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-edge py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills directory"
          title="Technologies and capabilities grouped by function."
          description="A working toolkit across administration, systems, digital platforms and operational support — without inflated proficiency scores."
        />

        <div className="mt-10 rounded-2xl border border-edge bg-card/60 py-5">
          <LogoLoop items={loopItems} speed={32} fadeOutColor="#080808" />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <FadeContent key={group.title} delay={index * 50}>
              <SpotlightCard className="h-full p-6">
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <AnimatedList items={group.items} className="mt-5 space-y-2.5" />
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
