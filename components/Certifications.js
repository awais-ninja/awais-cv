import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Certifications() {
  return (
    <section className="border-b border-edge bg-surface py-20 sm:py-24">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Professional licences and awareness training."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((item, index) => (
            <Reveal key={item.name} delay={index * 40}>
              <article className="card card-hover h-full p-6">
                <Award className="size-5 text-gold" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.name}</h3>
                {item.issuer ? (
                  <p className="mt-2 text-sm text-muted">{item.issuer}</p>
                ) : null}
                {item.date ? (
                  <p className="mt-1 text-sm text-muted">{item.date}</p>
                ) : null}
                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm text-gold-light hover:underline"
                  >
                    View credential
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
