"use client";

import { Mail, Phone } from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import DownloadCvButton from "@/components/DownloadCvButton";
import ProfilePortrait from "@/components/ProfilePortrait";
import LightRays from "@/components/react-bits/LightRays";
import Magnet from "@/components/react-bits/Magnet";
import Particles from "@/components/react-bits/Particles";
import RotatingText from "@/components/react-bits/RotatingText";
import ShinyText from "@/components/react-bits/ShinyText";
import SplitText from "@/components/react-bits/SplitText";
import StarBorder from "@/components/react-bits/StarBorder";
import TextType from "@/components/react-bits/TextType";
import TiltedCard from "@/components/react-bits/TiltedCard";
import TrueFocus from "@/components/react-bits/TrueFocus";
import { site } from "@/data/site";
import usePrefersReducedMotion from "@/lib/usePrefersReducedMotion";
import { isLinkedInConfigured } from "@/lib/utils";

export default function Hero({ cvAvailable, profileAvailable }) {
  const linkedInReady = isLinkedInConfigured(site.linkedInUrl);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="home" className="hero-glow relative overflow-hidden border-b border-edge">
      {!reducedMotion ? (
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-0 opacity-50">
            <Particles />
          </div>
          <LightRays
            raysOrigin="top-right"
            raysColor="#C9A45C"
            raysSpeed={0.55}
            lightSpread={1.5}
            rayLength={1.35}
            fadeDistance={1.1}
            saturation={0.85}
            followMouse
            mouseInfluence={0.08}
            noiseAmount={0.04}
          />
        </div>
      ) : null}

      <div className="section-shell relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.26em] text-muted uppercase">
            {site.name} • {site.location}
          </p>
          <p className="mt-4 text-sm text-gold">
            <RotatingText texts={site.positioning} />
          </p>

          <h1 className="mt-5 font-display text-[2.15rem] leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            {reducedMotion ? (
              <>
                Business Operations.
                <span className="block text-gold">Digital Systems.</span>
                Technical Support.
              </>
            ) : (
              <>
                <SplitText
                  text="Business Operations."
                  tag="span"
                  className="block font-display"
                  delay={35}
                  duration={0.8}
                />
                <ShinyText
                  text="Digital Systems."
                  className="block font-display"
                  color="#C9A45C"
                  shineColor="#E5C77A"
                  speed={2.8}
                  delay={1.2}
                />
                <SplitText
                  text="Technical Support."
                  tag="span"
                  className="block font-display"
                  delay={45}
                  duration={0.8}
                />
              </>
            )}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {reducedMotion ? (
              "Multi-skilled professional with 5+ years of experience across office administration, client services, digital marketing, IT support and business operations, combining a Computer Science background with an MSc in Project Management."
            ) : (
              <TextType
                text="Multi-skilled professional with 5+ years of experience across office administration, client services, digital marketing, IT support and business operations, combining a Computer Science background with an MSc in Project Management."
                speed={12}
              />
            )}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Experience supporting professional-services firms, small businesses
            and UK operational environments — connecting administration,
            technology and client communication.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Magnet disabled={reducedMotion} padding={40} magnetStrength={8}>
              <StarBorder as="span" color="#C9A45C">
                <a href="#experience" className="btn btn-primary border-0">
                  View Experience
                </a>
              </StarBorder>
            </Magnet>
            <Magnet disabled={reducedMotion} padding={40} magnetStrength={8}>
              <DownloadCvButton available={cvAvailable} variant="secondary" />
            </Magnet>
            <a href="#contact" className="btn btn-ghost w-fit">
              Get in Touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 hover:text-gold-light"
              aria-label={`Email ${site.name}`}
            >
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 hover:text-gold-light"
              aria-label={`Call ${site.phoneDisplay}`}
            >
              <Phone className="size-4" aria-hidden="true" />
              Phone
            </a>
            {linkedInReady ? (
              <a
                href={site.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-light"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            ) : null}
          </div>
        </div>

        <div className="space-y-6">
          <TiltedCard>
            <ProfilePortrait available={profileAvailable} />
          </TiltedCard>
          <TrueFocus words={site.positioning} className="justify-center" />
        </div>
      </div>
    </section>
  );
}
