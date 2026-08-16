import { capabilities, securityCapability } from "@/data/capabilities";
import ElectricBorder from "@/components/react-bits/ElectricBorder";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";

export default function Capabilities() {
  return (
    <section className="border-b border-edge py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Core capabilities"
          title="A practical skill set across operations, people, systems and digital work."
          description="Not limited to a single job title — experienced across the functions that keep a professional organisation running."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {capabilities.map((group, index) => (
            <FadeContent key={group.title} delay={index * 60}>
              <SpotlightCard className="h-full p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-edge bg-background/60 px-3 py-1.5 text-sm text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>

        <FadeContent className="mt-4" delay={120}>
          <ElectricBorder>
            <article className="card p-6 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {securityCapability.title}
                </h3>
                <p className="text-sm text-muted">Additional operational experience</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {securityCapability.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-edge px-3 py-1.5 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </ElectricBorder>
        </FadeContent>
      </div>
    </section>
  );
}
