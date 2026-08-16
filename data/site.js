export const site = {
  name: "Awais Ahmad",
  initials: "AA",
  location: "United Kingdom",
  phoneDisplay: "07780 059219",
  phoneHref: "tel:+447780059219",
  email: "awais.brainloggers@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/awais-ahmad-mirza/",
  cvPath: "/Awais-Ahmad-CV.pdf",
  profileImage: "/images/profile.jpg",
  title: "Awais Ahmad | Administration, Digital Operations & IT Support",
  description:
    "Professional portfolio of Awais Ahmad, an MSc Project Management graduate with experience across office administration, digital operations, IT support, digital marketing, client services and business systems in the UK.",
  keywords: [
    "Awais Ahmad",
    "Office Administration",
    "Business Administration",
    "Digital Operations",
    "IT Support",
    "Project Support",
    "Digital Marketing",
    "Client Services",
    "United Kingdom",
  ],
  /**
   * Optional Formspree, Resend proxy or other form endpoint.
   * Leave empty until a backend is connected.
   * Can also be set via NEXT_PUBLIC_CONTACT_FORM_ENDPOINT.
   */
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
  positioning: [
    "Office Administration",
    "Digital Operations",
    "IT Support",
    "Digital Marketing",
    "Client Services",
    "Project Management",
  ],
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
