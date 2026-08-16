"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import GlassIcons from "@/components/react-bits/GlassIcons";
import Magnet from "@/components/react-bits/Magnet";
import StarBorder from "@/components/react-bits/StarBorder";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";
import { isLinkedInConfigured } from "@/lib/utils";

export default function Contact() {
  const linkedInReady = isLinkedInConfigured(site.linkedInUrl);

  const items = [
    {
      label: "Phone",
      value: site.phoneDisplay,
      href: site.phoneHref,
      icon: <Phone className="size-5" aria-hidden="true" />,
    },
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      icon: <Mail className="size-5" aria-hidden="true" />,
    },
    {
      label: "Location",
      value: site.location,
      icon: <MapPin className="size-5" aria-hidden="true" />,
    },
    linkedInReady
      ? {
          label: "LinkedIn",
          value: "awais-ahmad-mirza",
          href: site.linkedInUrl,
          external: true,
          icon: <LinkedInIcon className="size-5" />,
        }
      : {
          label: "LinkedIn",
          value: "Available on request",
          icon: <LinkedInIcon className="size-5" />,
        },
  ];

  return (
    <section id="contact" className="border-b border-edge py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to professional opportunities, collaborations and conversations across business operations, administration, IT support, project support and digital systems."
        />

        <div className="mt-10">
          <GlassIcons items={items} />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Magnet padding={36} magnetStrength={8}>
            <StarBorder as="a" href={`mailto:${site.email}`} color="#C9A45C">
              <span className="btn btn-primary border-0">Email Me</span>
            </StarBorder>
          </Magnet>
          <Magnet padding={36} magnetStrength={8}>
            <a href={site.phoneHref} className="btn btn-secondary">
              Call {site.phoneDisplay}
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
