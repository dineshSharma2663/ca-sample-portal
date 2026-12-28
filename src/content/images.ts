import type { SiteImage } from "@/types";

/**
 * Default photography for the demo, from Unsplash (free to use under the Unsplash
 * licence). Every image a page uses is referenced by key from here, so replacing
 * the whole set for a real firm is a one-file change: point `src` at
 * /public/images/... or another host listed in next.config.ts.
 */
// Ask Unsplash's CDN for a 2560px JPEG rather than the multi-megabyte original, so
// the Next.js image optimiser fetches ~300 KB per photo instead of 5–10 MB.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=2560&q=80&fm=jpg&fit=max`;

export const images = {
  delhi: { src: unsplash("1587474260584-136574528ed5"), alt: "India Gate in New Delhi at dusk" },
  office: { src: unsplash("1497215728101-856f4ea42174"), alt: "Bright office with tall windows and plants" },
  officeHall: { src: unsplash("1497366216548-37526070297c"), alt: "Quiet office corridor with glass meeting rooms" },
  teamFloor: { src: unsplash("1504384308090-c894fdcc538d"), alt: "Team working across an open-plan office" },
  towers: { src: unsplash("1486406146926-c627a92ad1ab"), alt: "Glass office towers seen from below" },
  taxDocuments: { src: unsplash("1554224155-6726b3ff858f"), alt: "Tax forms, a calculator and receipts on a desk" },
  signing: { src: unsplash("1450101499163-c8848c66ca85"), alt: "A professional signing documents" },
  analytics: { src: unsplash("1460925895917-afdab827c52f"), alt: "Laptop showing financial dashboards" },
  reports: { src: unsplash("1434626881859-194d67b2b86f"), alt: "Printed charts and a tablet during a financial review" },
  bookkeeping: { src: unsplash("1454165804606-c3d57bc86b40"), alt: "Laptops and paperwork on a shared desk" },
  boardroom: { src: unsplash("1542744173-8e7e53415bb0"), alt: "Board meeting around a conference table" },
  presentation: { src: unsplash("1556761175-5973dc0f32e7"), alt: "Founder presenting to a team in a bright office" },
  handshake: { src: unsplash("1521791136064-7986c2920216"), alt: "Two people shaking hands across a desk" },
  consultation: { src: unsplash("1551836022-d5d88e9218df"), alt: "Two colleagues reviewing work on a laptop" },
  planning: { src: unsplash("1586892477838-2b96e85e0f96"), alt: "Planning notes laid out beside a keyboard" },
  newspaper: { src: unsplash("1579532537598-459ecdaf39cc"), alt: "Business section of a newspaper" },
  indiaFlag: { src: unsplash("1532375810709-75b1da00537c"), alt: "Indian national flag against a blue sky" },
  startup: { src: unsplash("1600880292203-757bb62b4baf"), alt: "Startup team celebrating in a meeting" },
  ecommerce: { src: unsplash("1563013544-824ae1b704d3"), alt: "Online payment being made with a card and laptop" },
  manufacturing: { src: unsplash("1581091226825-a6a2a5aee158"), alt: "Engineer working with production equipment" },
  realEstate: { src: unsplash("1560518883-ce09059eeffa"), alt: "House keys beside a small model home" },
  professional: { src: unsplash("1559136555-9303baea8ebd"), alt: "Professional services office with people at work" },
  retail: { src: unsplash("1441986300917-64674bd600d8"), alt: "Well-lit retail clothing store" },
  technology: { src: unsplash("1518770660439-4636190af475"), alt: "Close-up of a circuit board" },
  pos: { src: unsplash("1556745757-8d76bdb6984b"), alt: "Card payment terminal on a shop counter" },
  portraitA: { src: unsplash("1519085360753-af0119f7cbe7"), alt: "Sample portrait of a partner in a suit" },
  portraitB: { src: unsplash("1560250097-0b93528c311a"), alt: "Sample portrait of a partner wearing glasses" },
  portraitC: { src: unsplash("1573496359142-b8d87734a5a2"), alt: "Sample portrait of a partner in a grey jacket" },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export const imageCredit = "Photography: Unsplash (sample images for demonstration)";
