import type { Service } from "@/types";

/** Service catalogue. Order here is the order shown on the site. */
export const services: Service[] = [
  {
    slug: "income-tax-filing",
    image: "taxDocuments",
    title: "Income tax filing",
    category: "Tax",
    summary: "Accurate returns for salaried people, professionals, businesses and NRIs.",
    description:
      "We prepare and file your income tax return after reconciling it with Form 26AS, AIS and TIS, so what you report matches what the department already sees. Notices, rectifications and refunds are handled too.",
    forWhom: ["Salaried professionals", "Freelancers and consultants", "Business owners", "NRIs with Indian income"],
    includes: [
      "Choosing the right ITR form and tax regime",
      "Reconciliation with AIS, TIS and Form 26AS",
      "Capital gains computation for shares, mutual funds and property",
      "Filing, e-verification and refund follow-up",
      "Replies to notices and rectification requests",
    ],
    documents: ["PAN and Aadhaar", "Form 16 or income statements", "Bank interest certificates", "Capital gains statements", "Investment and deduction proofs"],
    faqs: [
      { question: "When is the filing deadline?", answer: "For most individuals who are not subject to audit, the due date is usually 31 July after the financial year ends. Deadlines can be extended by notification, so we confirm the current date when you engage us." },
      { question: "Old or new tax regime?", answer: "The new regime is the default, but the old one can still be better if you claim large deductions. We calculate both before filing." },
    ],
    seo: { title: "Income Tax Return Filing in Delhi", description: "ITR filing for salaried people, professionals, businesses and NRIs in Delhi NCR, reconciled with AIS and Form 26AS." },
  },
  {
    slug: "gst-registration-returns",
    image: "pos",
    title: "GST registration and returns",
    category: "Tax",
    summary: "Registration, monthly and quarterly returns, reconciliations and notices.",
    description:
      "From your first GST registration to annual returns, we keep filings on time and input tax credit reconciled with GSTR-2B, so working capital isn't lost to mismatches.",
    forWhom: ["New businesses crossing the threshold", "E-commerce sellers", "Traders and manufacturers", "Service providers"],
    includes: [
      "GST registration and amendments",
      "GSTR-1, GSTR-3B and annual returns",
      "Input tax credit reconciliation with GSTR-2B",
      "E-invoicing and e-way bill guidance",
      "Replies to notices and assessments",
    ],
    documents: ["PAN of the business and promoters", "Proof of business address", "Bank account details", "Constitution documents"],
    faqs: [
      { question: "Do I need GST registration?", answer: "It depends on your turnover, the state you operate in and whether you supply goods or services. Some businesses, such as most online sellers, must register regardless of turnover. We check your case first." },
      { question: "Can you take over filings mid-year?", answer: "Yes. We review earlier returns for gaps before we start filing." },
    ],
    seo: { title: "GST Registration and Return Filing in Delhi", description: "GST consultant in Delhi for registration, GSTR-1, GSTR-3B, annual returns, ITC reconciliation and notices." },
  },
  {
    slug: "tax-planning",
    image: "reports",
    title: "Tax planning",
    category: "Tax",
    summary: "Legitimate, documented ways to reduce tax before the year ends.",
    description:
      "Planning works best in April, not March. We look at salary structure, investments, business expenses and family holdings to reduce tax within the law, and document every position.",
    forWhom: ["High-earning professionals", "Business owners and partners", "High-net-worth families", "Founders with ESOPs"],
    includes: ["Regime comparison and salary structuring", "Capital gains timing and harvesting", "Advance tax estimates", "Family and HUF planning", "Year-round review calls"],
    faqs: [
      { question: "Is tax planning the same as tax saving products?", answer: "No. Products are one small part. Most savings come from timing, structure and claiming what you're already entitled to." },
    ],
    seo: { title: "Tax Planning Services in Delhi", description: "Tax planning for professionals, business owners and HNIs in Delhi NCR. Regime comparison, capital gains and advance tax." },
  },
  {
    slug: "statutory-audit",
    image: "signing",
    title: "Statutory audit",
    category: "Assurance",
    summary: "Independent audits under the Companies Act and tax audits under the Income-tax Act.",
    description:
      "An audit should leave you with more than an opinion. We plan around your calendar, communicate findings early and give management a clear letter on controls worth fixing.",
    forWhom: ["Private and public limited companies", "LLPs requiring audit", "Businesses subject to tax audit", "Trusts and societies"],
    includes: ["Companies Act statutory audit", "Tax audit and Form 3CD", "CARO reporting", "Management letter on internal controls", "Coordination with bankers and investors"],
    faqs: [
      { question: "How long does an audit take?", answer: "For a small or mid-sized company with organised books, fieldwork usually takes one to three weeks. Planning early avoids the September rush." },
    ],
    seo: { title: "Statutory Audit and Tax Audit Services in Delhi", description: "Statutory audit, tax audit and CARO reporting for companies and LLPs in Delhi NCR." },
  },
  {
    slug: "internal-audit",
    image: "boardroom",
    title: "Internal audit",
    category: "Assurance",
    summary: "Risk-based reviews of processes, controls and leakages.",
    description:
      "We test how money actually moves through your business, from purchase to payment and order to cash, and report gaps in plain language with owners and deadlines.",
    forWhom: ["Growing companies with multiple locations", "Manufacturers and distributors", "Boards and audit committees"],
    includes: ["Risk assessment and audit plan", "Process walkthroughs and control testing", "Inventory and cash verification", "Quarterly reports to management", "Follow-up on agreed actions"],
    faqs: [{ question: "Is internal audit mandatory?", answer: "It's required for certain classes of companies under the Companies Act. Many smaller businesses choose it anyway to catch leakages early." }],
    seo: { title: "Internal Audit Services in Delhi", description: "Risk-based internal audit, process reviews and control testing for businesses in Delhi NCR." },
  },
  {
    slug: "accounting-bookkeeping",
    image: "bookkeeping",
    title: "Accounting and bookkeeping",
    category: "Corporate",
    summary: "Clean monthly books, ready for tax, audit and decisions.",
    description:
      "We keep your books current on Tally, Zoho Books or the software you already use, and close each month with reconciled bank, GST and payables, so year-end is a formality.",
    forWhom: ["Startups and small businesses", "Professional firms", "Businesses without an in-house accountant"],
    includes: ["Monthly bookkeeping and bank reconciliation", "Payables, receivables and payroll entries", "TDS computation and returns", "Monthly MIS summary", "Year-end finalisation"],
    faqs: [{ question: "Will I have to change my software?", answer: "No. We work in your existing system and suggest a change only if it genuinely saves time." }],
    seo: { title: "Accounting and Bookkeeping Services in Delhi", description: "Outsourced accounting, bookkeeping, TDS and payroll entries for small businesses and startups in Delhi NCR." },
  },
  {
    slug: "company-registration",
    image: "handshake",
    title: "Company registration",
    category: "Corporate",
    summary: "Private limited, LLP, OPC or partnership, set up correctly from day one.",
    description:
      "We help you choose the structure that fits your funding plans, tax position and liability, then handle name approval, incorporation, PAN, TAN and bank account paperwork.",
    forWhom: ["First-time founders", "Partners formalising a business", "Foreign companies entering India"],
    includes: ["Structure advice: Pvt Ltd, LLP, OPC or partnership", "Name reservation and incorporation filings", "PAN, TAN and GST registration", "Founders' agreement checklist", "Post-incorporation compliance calendar"],
    documents: ["PAN and Aadhaar of directors or partners", "Address proof of directors", "Registered office proof and NOC", "Photographs"],
    faqs: [{ question: "How long does incorporation take?", answer: "Typically one to two weeks once documents are in order, depending on government processing times." }],
    seo: { title: "Company Registration in Delhi", description: "Private limited company, LLP and OPC registration in Delhi with PAN, TAN and GST setup." },
  },
  {
    slug: "roc-compliance",
    image: "planning",
    title: "ROC compliance",
    category: "Corporate",
    summary: "Annual filings, board records and event-based forms with the Registrar of Companies.",
    description:
      "Missed ROC filings attract daily penalties and can lead to director disqualification. We keep a calendar for your company, prepare filings and maintain statutory registers.",
    forWhom: ["Private limited companies", "LLPs", "Companies that have fallen behind on filings"],
    includes: ["Annual returns and financial statement filings", "Director KYC and changes in directors", "Share allotments and transfers", "Board and general meeting minutes", "Catch-up filings for past years"],
    faqs: [{ question: "We haven't filed for two years. Can this be fixed?", answer: "Usually, yes. We assess the backlog, estimate the additional fees and file in the right order." }],
    seo: { title: "ROC Compliance Services in Delhi", description: "ROC annual filings, director KYC, share allotments and statutory registers for companies and LLPs in Delhi." },
  },
  {
    slug: "startup-advisory",
    image: "presentation",
    title: "Startup advisory",
    category: "Advisory",
    summary: "Finance, compliance and fundraising support from incorporation to Series A.",
    description:
      "We set up the finance function a startup can grow into: clean cap tables, investor-ready books, DPIIT recognition, ESOP structuring and due diligence support.",
    forWhom: ["Pre-seed and seed-stage founders", "Startups preparing to raise", "Founders setting up ESOP pools"],
    includes: ["DPIIT recognition and tax exemption applications", "Cap table and ESOP structuring", "Valuation coordination for fundraising", "Due diligence preparation", "Investor reporting templates"],
    faqs: [{ question: "Do you work with very early-stage startups?", answer: "Yes. Getting the basics right early is cheaper than fixing them during due diligence." }],
    seo: { title: "Startup Advisory and CA Services in Delhi", description: "CA services for startups in Delhi NCR: DPIIT recognition, ESOPs, cap tables and fundraising due diligence." },
  },
  {
    slug: "virtual-cfo",
    image: "analytics",
    title: "Virtual CFO services",
    category: "Advisory",
    summary: "Senior financial leadership, part-time, for businesses that aren't ready for a full-time CFO.",
    description:
      "A monthly rhythm of numbers you can act on: cash flow forecasts, budgets, unit economics and board packs, with a partner who joins your key decisions.",
    forWhom: ["SMEs with ₹5–100 crore turnover", "Funded startups", "Family businesses professionalising"],
    includes: ["Monthly MIS and board packs", "Cash flow forecasting", "Budgeting and variance analysis", "Banking and credit relationships", "Pricing and margin reviews"],
    faqs: [{ question: "How much time does a virtual CFO spend with us?", answer: "Engagements are usually two to six days a month, set by the stage and complexity of your business." }],
    seo: { title: "Virtual CFO Services in Delhi NCR", description: "Part-time CFO services for SMEs and startups in Delhi NCR: MIS, cash flow, budgets and board reporting." },
  },
  {
    slug: "nri-taxation",
    image: "indiaFlag",
    title: "NRI taxation",
    category: "Tax",
    summary: "Indian tax returns, property sales, repatriation and residency questions for NRIs.",
    description:
      "We handle the Indian side of an NRI's finances: residential status, tax on rent and capital gains, lower TDS certificates, DTAA relief and the forms needed to move money abroad.",
    forWhom: ["NRIs with rental or investment income in India", "NRIs selling property in India", "Returning Indians"],
    includes: ["Residential status determination", "ITR filing with DTAA relief", "Lower or nil TDS certificates on property sale", "Form 15CA and 15CB for remittances", "Returning-resident planning"],
    faqs: [{ question: "Can you work with me while I'm abroad?", answer: "Yes. Most NRI engagements run entirely over email and video calls, with documents shared through a secure portal." }],
    seo: { title: "NRI Tax Consultant in Delhi", description: "NRI taxation services: ITR filing, DTAA, property sale TDS, Form 15CA/15CB and repatriation support." },
  },
  {
    slug: "business-advisory",
    image: "towers",
    title: "Business advisory",
    category: "Advisory",
    summary: "Restructuring, succession, financing and decisions that need a second opinion.",
    description:
      "For the decisions that don't fit a form: restructuring a group, planning succession in a family business, raising debt or evaluating an acquisition. We model the options and their tax consequences.",
    forWhom: ["Family businesses", "Promoters planning succession", "Companies evaluating acquisitions"],
    includes: ["Business restructuring and conversions", "Succession and family settlement planning", "Project reports and bank financing", "Acquisition due diligence", "Financial modelling"],
    faqs: [{ question: "Is this a one-time engagement?", answer: "It can be. Many advisory projects are scoped around a single decision." }],
    seo: { title: "Business Advisory Services in Delhi", description: "Business advisory for Delhi NCR companies and family businesses: restructuring, succession, financing and due diligence." },
  },
];

export const serviceCategories = ["Tax", "Assurance", "Corporate", "Advisory"] as const;
