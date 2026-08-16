import { Mail, Phone } from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import ShinyText from "@/components/react-bits/ShinyText";
import { navigation, site } from "@/data/site";
import { isLinkedInConfigured } from "@/lib/utils";

export default function Footer() {
  const year = new Date().getFullYear();
  const linkedInReady = isLinkedInConfigured(site.linkedInUrl);

  return (
    <footer className="border-t border-edge py-12">
      <div className="section-shell flex flex-col gap-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">
              <ShinyText text={site.name} color="#FFFFFF" shineColor="#E5C77A" speed={3.2} />
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              Office Administration • Digital Operations • IT Support
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-muted hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex size-10 items-center justify-center rounded-full border border-edge text-muted hover:border-gold/40 hover:text-gold-light"
              aria-label="Email"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex size-10 items-center justify-center rounded-full border border-edge text-muted hover:border-gold/40 hover:text-gold-light"
              aria-label="Phone"
            >
              <Phone className="size-4" aria-hidden="true" />
            </a>
            {linkedInReady ? (
              <a
                href={site.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-full border border-edge text-muted hover:border-gold/40 hover:text-gold-light"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="size-4" />
              </a>
            ) : null}
          </div>
        </div>

        <p className="text-sm text-muted">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
