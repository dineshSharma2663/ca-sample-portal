/** Shared domain types. Content files implement these; UI components consume them. */

import type { ThemeName } from "@/config/themes";

export type SiteImage = { src: string; alt: string };

export type BrandColors = {
  ink: string;
  midnight: string;
  champagne: string;
  ivory: string;
  stone: string;
  slate: string;
};

export type Address = {
  line1: string;
  line2?: string;
  locality: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  /** Used for structured data and the map link. */
  geo?: { lat: number; lng: number };
};

export type SocialLink = { label: string; href: string };

export type OpeningHours = {
  days: string;
  /** Schema.org day names, e.g. ["Monday", "Tuesday"]. */
  schemaDays: string[];
  opens: string;
  closes: string;
};

export type SiteConfig = {
  /** Shown as a banner when true. Turn off for a real client. */
  isDemo: boolean;
  firmName: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  establishedYear: number;
  copyrightYear: number;
  logo: { monogram: string; wordmark: string };
  /** Default colour theme, a key of src/config/themes.ts. */
  theme: ThemeName;
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappMessage: string;
    email: string;
    address: Address;
    hours: OpeningHours[];
    mapEmbedUrl?: string;
    mapLink: string;
  };
  registration: {
    /** Leave values as placeholders until the firm supplies real ones. */
    firmRegistrationNumber: string;
    gstin: string;
    note: string;
  };
  social: SocialLink[];
  features: {
    /** ICAI guidelines restrict some forms of solicitation. Let the firm decide. */
    showTestimonials: boolean;
    showWhatsApp: boolean;
    /** Floating colour picker for presenting theme options to a client. Turn off for production. */
    themeSwitcher: boolean;
  };
  seo: { keywords: string[]; areaServed: string[] };
};

export type NavItem = { label: string; href: string };

export type ServiceCategory = "Tax" | "Assurance" | "Corporate" | "Advisory";

export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  /** One line for lists. */
  summary: string;
  /** Two or three sentences for the detail panel and page intro. */
  description: string;
  forWhom: string[];
  includes: string[];
  documents?: string[];
  faqs: Faq[];
  /** Key into src/content/images.ts */
  image: string;
  seo: { title: string; description: string };
};

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  challenges: string[];
  relatedServices: string[];
  image: string;
};

export type Leader = {
  name: string;
  role: string;
  credentials: string;
  focus: string;
  bio: string;
  photo?: string;
  isSample: boolean;
};

export type Testimonial = {
  quote: string;
  attribution: string;
  context: string;
  isSample: boolean;
};

export type ArticleCategory =
  | "Income tax"
  | "GST"
  | "Compliance"
  | "Startup finance"
  | "Business advisory";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "note"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  /** ISO date, e.g. "2026-11-18". */
  publishedAt: string;
  readingMinutes: number;
  author: string;
  image?: string;
  body: ArticleBlock[];
};

export type ApproachStep = { title: string; text: string };
export type Principle = { title: string; text: string };
export type Credential = { label: string; value: string; isSample: boolean };
