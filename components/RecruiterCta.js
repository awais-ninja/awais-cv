"use client";

import DownloadCvButton from "@/components/DownloadCvButton";
import FadeContent from "@/components/react-bits/FadeContent";
import Magnet from "@/components/react-bits/Magnet";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import StarBorder from "@/components/react-bits/StarBorder";
import usePrefersReducedMotion from "@/lib/usePrefersReducedMotion";

export default function RecruiterCta({ cvAvailable }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="border-b border-edge bg-surface py-20 sm:py-24">
      <div className="section-shell">
        <FadeContent>
          <SpotlightCard className="px-6 py-10 text-center sm:px-12 sm:py-14">
            <h2 className="mx-auto max-w-3xl font-display text-3xl leading-tight text-white sm:text-4xl">
              Looking for someone who understands both operations and technology?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
              I bring experience across administration, client services, digital
              systems, IT support and project management, allowing me to work
              effectively across both business and technical environments.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnet disabled={reducedMotion} padding={40} magnetStrength={8}>
                <StarBorder as="span" color="#C9A45C">
                  <a href="#contact" className="btn btn-primary border-0">
                    Contact Me
                  </a>
                </StarBorder>
              </Magnet>
              <Magnet disabled={reducedMotion} padding={40} magnetStrength={8}>
                <DownloadCvButton available={cvAvailable} variant="secondary" />
              </Magnet>
            </div>
          </SpotlightCard>
        </FadeContent>
      </div>
    </section>
  );
}
