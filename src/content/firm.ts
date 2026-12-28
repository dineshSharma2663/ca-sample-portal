import type { ApproachStep, Credential, Industry, Leader, Principle, Testimonial } from "@/types";

/** Firm-level content: everything a new client would rewrite with their own facts. */

export const intro = {
  statement: "Numbers carry decisions. We make sure they carry them well.",
  body: [
    "Northstar & Associates is a fictional Chartered Accountancy practice used to demonstrate this website. The copy describes the kind of firm it represents: a partner-led team in central Delhi working with founders, family businesses, professionals and NRIs.",
    "Clients come to us for a return, an audit or a registration. They stay because someone senior answers the phone, explains the trade-offs and remembers the context next year.",
  ],
};

export const principles: Principle[] = [
  { title: "A partner on every engagement", text: "Your work is reviewed by a qualified Chartered Accountant, not passed down a chain." },
  { title: "Deadlines kept in writing", text: "Each client receives a compliance calendar at the start of the year, and reminders before every due date." },
  { title: "Fees agreed before work starts", text: "A written scope and fee for each engagement. If the scope changes, we tell you first." },
  { title: "Advice you can follow", text: "Plain-language explanations of what the law says, what it means for you and what we recommend." },
];

export const approach: ApproachStep[] = [
  { title: "Listen", text: "A first conversation about your situation, deadlines and worries. No obligation." },
  { title: "Scope", text: "A written proposal setting out what we'll do, what we need from you and the fee." },
  { title: "Deliver", text: "Work is prepared, reviewed by a partner and filed on time, with updates along the way." },
  { title: "Review", text: "A short review after each cycle to plan the year ahead and catch anything that changed." },
];

export const industries: Industry[] = [
  { slug: "startups", image: "startup", name: "Startups", summary: "Incorporation, DPIIT recognition, ESOPs and investor-ready books.", challenges: ["Fundraising due diligence", "ESOP taxation", "Founder compliance"], relatedServices: ["startup-advisory", "company-registration", "virtual-cfo"] },
  { slug: "e-commerce", image: "ecommerce", name: "E-commerce", summary: "Marketplace reconciliations, TCS and multi-state GST.", challenges: ["Marketplace settlement reconciliation", "TCS credits", "Registrations across states"], relatedServices: ["gst-registration-returns", "accounting-bookkeeping"] },
  { slug: "manufacturing", image: "manufacturing", name: "Manufacturing", summary: "Costing, inventory controls, audits and working capital.", challenges: ["Inventory valuation", "Input tax credit on capital goods", "Bank financing"], relatedServices: ["statutory-audit", "internal-audit", "business-advisory"] },
  { slug: "real-estate", image: "realEstate", name: "Real estate", summary: "Project accounting, GST on construction and property transactions.", challenges: ["GST on under-construction property", "Joint development agreements", "Capital gains on sale"], relatedServices: ["gst-registration-returns", "tax-planning", "statutory-audit"] },
  { slug: "professional-services", image: "professional", name: "Professional services", summary: "Practices of doctors, lawyers, architects and consultants.", challenges: ["Presumptive taxation choices", "Partnership structuring", "Advance tax"], relatedServices: ["income-tax-filing", "tax-planning", "accounting-bookkeeping"] },
  { slug: "retail", image: "retail", name: "Retail", summary: "Multi-outlet bookkeeping, GST and stock audits.", challenges: ["Cash management", "Stock reconciliation", "Composition vs regular GST"], relatedServices: ["accounting-bookkeeping", "internal-audit", "gst-registration-returns"] },
  { slug: "technology", image: "technology", name: "Technology", summary: "SaaS revenue recognition, export of services and foreign remittances.", challenges: ["Export of services under GST", "Foreign inward remittance", "Transfer pricing basics"], relatedServices: ["virtual-cfo", "startup-advisory", "nri-taxation"] },
];

export const leaders: Leader[] = [
  { name: "Sample Partner One", photo: "portraitA", role: "Managing Partner", credentials: "FCA", focus: "Audit and assurance", bio: "Placeholder profile. Replace with the managing partner's real background, years of practice and areas of expertise.", isSample: true },
  { name: "Sample Partner Two", photo: "portraitB", role: "Partner", credentials: "FCA, DISA", focus: "Direct tax and NRI taxation", bio: "Placeholder profile. Replace with real qualifications and experience before publishing.", isSample: true },
  { name: "Sample Partner Three", photo: "portraitC", role: "Partner", credentials: "ACA", focus: "GST and startup advisory", bio: "Placeholder profile. Replace with real qualifications and experience before publishing.", isSample: true },
];

export const testimonials: Testimonial[] = [
  { quote: "They explained the difference between the two tax regimes in ten minutes, with my own numbers. I've never had that from an accountant before.", attribution: "Sample client", context: "Salaried professional, Gurugram", isSample: true },
  { quote: "Our GST credits finally match. The monthly reconciliation alone has paid for the engagement.", attribution: "Sample client", context: "Founder, D2C brand", isSample: true },
  { quote: "During due diligence the investors' team had very few questions about our books. That says enough.", attribution: "Sample client", context: "Co-founder, SaaS startup", isSample: true },
];

export const credentials: Credential[] = [
  { label: "In practice since", value: "2009", isSample: true },
  { label: "Partners", value: "3 Chartered Accountants", isSample: true },
  { label: "Team", value: "18 professionals", isSample: true },
  { label: "Clients served", value: "400+ across India and abroad", isSample: true },
];

export const values = [
  { title: "Independence", text: "We give the opinion the facts support, even when it isn't the one a client hoped for." },
  { title: "Care", text: "Every file is someone's livelihood. We treat deadlines and data with that in mind." },
  { title: "Clarity", text: "If we can't explain it simply, we haven't understood it well enough." },
];
