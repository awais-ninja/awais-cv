"use client";

import FadeContent from "@/components/react-bits/FadeContent";
import CountUp from "@/components/react-bits/CountUp";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { highlights } from "@/data/capabilities";
import usePrefersReducedMotion from "@/lib/usePrefersReducedMotion";

export default function Highlights() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section aria-label="Professional highlights" className="border-b border-edge bg-surface">
      <div className="section-shell py-10 sm:py-12">
        <FadeContent duration={700}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
            {highlights.map((item) => (
              <li key={`${item.value}-${item.detail}`}>
                <SpotlightCard className="h-full px-4 py-5 text-center sm:px-5">
                  <p className="font-display text-2xl text-gold sm:text-3xl">
                    {item.countTo && !reducedMotion ? (
                      <>
                        <CountUp to={item.countTo} duration={1.4} />
                        {item.suffix}
                      </>
                    ) : (
                      item.value
                    )}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">{item.detail}</p>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </FadeContent>
      </div>
    </section>
  );
}
