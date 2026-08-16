"use client";

import { useMemo, useState } from "react";
import { experience, experienceFilters } from "@/data/experience";
import ExperienceCard from "@/components/ExperienceCard";
import SectionHeading from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

export default function Experience() {
  const [active, setActive] = useState("all");

  const visibleRoles = useMemo(() => {
    if (active === "all") return experience;
    return experience.filter((role) => role.categories.includes(active));
  }, [active]);

  return (
    <section id="experience" className="border-b border-edge bg-surface py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Professional experience"
          title="A complete record of operational, digital, technical and site-based work."
          description="All roles are shown by default. Use the filters to view a specific function."
        />

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label="Filter experience"
        >
          {experienceFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active === filter.id}
              onClick={() => setActive(filter.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                active === filter.id
                  ? "border-gold/50 bg-gold text-background"
                  : "border-edge text-muted hover:border-gold/30 hover:text-white",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="relative mt-10 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-3 before:hidden before:w-px before:bg-edge lg:before:block lg:pl-14">
          {visibleRoles.map((role) => (
            <div key={role.id} className="relative">
              <span
                className="absolute top-8 left-1 hidden size-4 rounded-full border border-gold/50 bg-background lg:block"
                aria-hidden="true"
              />
              <ExperienceCard role={role} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
