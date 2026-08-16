import { education } from "@/data/education";
import { site } from "@/data/site";
import { getSiteUrl, isLinkedInConfigured } from "@/lib/utils";

export default function JsonLd() {
  const siteUrl = getSiteUrl();
  const alumniOf = education
    .filter((item) => item.institution)
    .map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.institution,
    }));

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: siteUrl,
    email: `mailto:${site.email}`,
    telephone: site.phoneHref.replace("tel:", ""),
    jobTitle: "Administration, Digital Operations and IT Support Professional",
    address: {
      "@type": "PostalAddress",
      addressCountry: "GB",
    },
    knowsAbout: site.positioning,
    alumniOf,
  };

  if (isLinkedInConfigured(site.linkedInUrl)) {
    data.sameAs = [site.linkedInUrl];
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
