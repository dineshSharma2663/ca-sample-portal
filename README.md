# Northstar & Associates — CA firm website (demo)

A white-label website for Chartered Accountant firms, shown here for a **fictional** firm,
"Northstar & Associates, Chartered Accountants | New Delhi". All names, numbers, quotes and
registration details are sample content and are labelled as such on the site.

Design rationale and the critique behind it are in [DESIGN.md](DESIGN.md).

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4 (tokens in `src/app/globals.css`)
- Motion for React (`motion/react`)
- No other runtime dependencies (`server-only` is a build-time guard)

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

Requires Node 20.9 or newer. Fonts (Instrument Serif and Manrope) are fetched by `next/font` at build
time and self-hosted, so the build machine needs internet access.

## Project structure

```
src/
  app/                    routes, metadata, sitemap.ts, robots.ts, opengraph-image.tsx
    api/consultation/     form endpoint (validates, filters spam, calls a repository)
  components/
    art/                  SVG artwork: Colonnade (hero), ArchMark, Portrait, ArticleArt
    layout/               Header, Footer, MobileActionBar, DemoBanner, JsonLd, Logo
    sections/             page sections (Hero, ServiceIndex, WhyUs, Industries, …)
    ui/                   Button, Section, Container, SectionHeading, Reveal, SampleTag
  config/site.ts          firm identity, contact, colours, feature flags  ← white-label
  content/                services, industries, people, articles, home copy  ← white-label
  features/
    consultation/         form, validation, gateway (client) and repository (server)
    services/, insights/  read-only query functions over content
  hooks/  lib/  types/
```

Content is separated from presentation: sections receive typed data (`src/types`) and never
import firm-specific strings directly.

## Re-brand it for a real firm

1. **`src/config/site.ts`**: firm name, tagline, URL, phone, WhatsApp number, email, address,
   hours, theme, social links, FRN and GSTIN. Set `isDemo: false` to remove the demo banner
   and allow search indexing (`robots.txt` and the `noindex` meta both follow this flag).
2. **`src/content/`**: replace partners (`firm.ts`), testimonials, credentials, services,
   industries and articles. Remove every `isSample: true` once real data is in.
3. **Map**: paste a Google Maps embed URL into `contact.mapEmbedUrl`.
4. **Photos**: every photo is listed once in `src/content/images.ts` and referenced by key
   (`image: "signing"`). Replace an entry's `src` with the firm's own photo (put files in
   `public/images/` and use `"/images/office.jpg"`) and every page using it updates. Partner
   photos are `portraitA/B/C`; delete a leader's `photo` to show initials instead.
5. **Testimonials**: ICAI's Code of Ethics restricts solicitation and advertising by CAs.
   Ask the firm to confirm what they may publish; `features.showTestimonials` turns the
   section off.

No UI component needs editing for any of the above.

## Colour themes

Eleven palettes live in `src/config/themes.ts`: `navy` (default), `royalPink`, `navySky`,
`forest`, `purplePink`, `violetBlue`, `plumMagenta`, `blueGreen`, `skyLight`, `greenMagenta`
and `violetGreen`. Each sets six tokens (ink, midnight, champagne, ivory, stone, slate) and
every component, including the SVG artwork, reads only those, so one theme re-colours the whole
site. All of them pass WCAG AA contrast for body text, secondary text and buttons.

- **Pick the client's theme**: set `theme: "navySky"` in `src/config/site.ts`.
- **Show options in a meeting**: `features.themeSwitcher: true` adds a floating Theme button.
  The choice is remembered in the browser. Set it to `false` before going live.
- **Add a palette**: copy an entry in `themes.ts` and change the hex values. Keep `slate` at
  4.5:1 or better against `ivory`.

## Images

Photos are from [Unsplash](https://unsplash.com/license) (free for commercial use, no
attribution required; credit is still courteous). They are hotlinked through `next/image`,
which serves AVIF or WebP sized to each layout. Measured on the dev server: 10–60 KB per photo
at 1080px wide, about 110 KB for the full-width India Gate band at 2048px; the homepage loads
about 200 KB of images on first view. `deviceSizes` in `next.config.ts` caps widths at 2560px.
For a client launch, replace stock people photos with the firm's own team and office: it builds
more trust than stock imagery.

## Connect the enquiry form

The form depends only on the `ConsultationGateway` interface
(`src/features/consultation/types.ts`). By default it posts to `/api/consultation`, which:

1. validates every field again on the server (`validation.ts`, shared with the browser),
2. drops likely spam silently (honeypot field, a minimum fill time and a link count),
3. hands valid requests to a `ConsultationRepository`.

The demo uses `mockConsultationRepository`, which logs and stores nothing. To go live,
implement `ConsultationRepository` in `src/features/consultation/server/repository.ts` (email via
Resend or Brevo, a CRM, a Google Sheet or a database) and swap it in the route. For heavier
traffic, add rate limiting or Cloudflare Turnstile in front of the route.

## SEO built in

- Unique title, description, canonical URL and Open Graph data per page (`lib/seo.ts`)
- JSON-LD: `AccountingService` site-wide, plus `Service`, `FAQPage`, `Article` and
  `BreadcrumbList` on detail pages (`lib/schema.ts`)
- `sitemap.xml`, `robots.txt` and a generated share image
- All 12 service pages and all articles are prerendered as static HTML
- Semantic landmarks, one `h1` per page, skip link, visible focus, reduced-motion support

Lighthouse scores and Core Web Vitals have **not** been measured yet. Run Lighthouse against
`npm run build && npm start` (or the deployed URL) before quoting numbers to a client.

## Deploy

- **Vercel or Netlify**: works as is. Note that Vercel's free Hobby plan is for
  non-commercial use, so use a paid plan for a client site.
- **Cloudflare**: use the OpenNext Cloudflare adapter, since the form route needs a server runtime.
- **Static hosting only**: remove `app/api`, point the gateway at an external form endpoint,
  and turn on `output: "export"`.
# ca-sample-portal
