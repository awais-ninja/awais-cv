import { education, researchProject } from "@/data/education";
import FadeContent from "@/components/react-bits/FadeContent";
import GradientText from "@/components/react-bits/GradientText";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="border-b border-edge py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in project management and computer science."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {education.map((item, index) => (
            <FadeContent key={item.title} delay={index * 70}>
              <SpotlightCard className={`h-full p-6 sm:p-7 ${item.featured ? "border-gold/30" : ""}`}>
                {item.featured ? (
                  <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                    Postgraduate
                  </p>
                ) : null}
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                {item.degree && item.degree !== item.title ? (
                  <p className="mt-2 text-sm text-muted">{item.degree}</p>
                ) : null}
                {item.institution ? (
                  <p className="mt-3 text-gold-light">{item.institution}</p>
                ) : null}
                {item.location ? (
                  <p className="mt-1 text-sm text-muted">{item.location}</p>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted">
                  {item.status ? (
                    <span className="rounded-full border border-edge px-3 py-1">
                      {item.status}
                    </span>
                  ) : null}
                  {item.year ? (
                    <span className="rounded-full border border-edge px-3 py-1">
                      {item.year}
                    </span>
                  ) : null}
                </div>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>

        <FadeContent className="mt-4" delay={80}>
          <SpotlightCard className="rounded-2xl border-gold/25 p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              {researchProject.type}
            </p>
            <h3 className="mt-4 max-w-4xl font-display text-2xl leading-snug sm:text-3xl">
              <GradientText>{researchProject.title}</GradientText>
            </h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              {researchProject.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {researchProject.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-edge px-3 py-1.5 text-sm text-muted"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </FadeContent>
      </div>
    </section>
  );
}
