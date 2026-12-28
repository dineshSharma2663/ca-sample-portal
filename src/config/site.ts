import type { NavItem, SiteConfig } from "@/types";

/**
 * White-label settings. To re-brand the site for another firm, change this file
 * (and the files in src/content). No UI component needs editing.
 *
 * Every value below is FICTIONAL demo data.
 */
export const site: SiteConfig = {
  isDemo: true,
  firmName: "Northstar & Associates",
  shortName: "Northstar",
  tagline: "Chartered Accountants | New Delhi",
  description:
    "Chartered Accountants in New Delhi for income tax, GST, audit, company registration, ROC compliance, NRI taxation and virtual CFO services.",
  url: "https://northstar-demo.example",
  locale: "en_IN",
  establishedYear: 2009,
  copyrightYear: 2026,
  logo: { monogram: "N", wordmark: "Northstar & Associates" },
  theme: "navy",
  contact: {
    phone: "+911100000000",
    phoneDisplay: "+91 11 0000 0000",
    whatsapp: "911100000000",
    whatsappMessage: "Hello, I'd like to book a consultation.",
    email: "hello@northstar-demo.example",
    address: {
      line1: "Sample Office, 4th Floor",
      line2: "Barakhamba Road",
      locality: "Connaught Place",
      city: "New Delhi",
      region: "Delhi",
      postalCode: "110001",
      country: "IN",
      geo: { lat: 28.6304, lng: 77.2244 },
    },
    hours: [
      {
        days: "Monday to Friday",
        schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:30",
        closes: "18:30",
      },
      { days: "Saturday", schemaDays: ["Saturday"], opens: "10:00", closes: "14:00" },
    ],
    mapLink: "https://maps.google.com/?q=Connaught+Place+New+Delhi",
  },
  registration: {
    firmRegistrationNumber: "FRN 000000N (sample)",
    gstin: "07XXXXX0000X0XX (sample)",
    note: "Registration details shown are placeholders for a fictional demo firm. This website is not affiliated with or endorsed by the Institute of Chartered Accountants of India.",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
  features: { showTestimonials: true, showWhatsApp: true, themeSwitcher: true },
  seo: {
    keywords: [
      "Chartered Accountant in Delhi",
      "CA firm in Delhi NCR",
      "GST consultant in Delhi",
      "Income tax consultant in Delhi",
      "Company registration Delhi",
      "Audit services Delhi",
    ],
    areaServed: ["New Delhi", "Delhi NCR", "Gurugram", "Noida"],
  },
};

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
