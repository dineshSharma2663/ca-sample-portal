# Northstar & Associates — design plan

A demonstration website for a fictional Delhi CA firm. The demo is white-label: every
firm-specific detail lives in `src/config` and `src/content`.

## Subject, audience, job

- **Subject:** a mid-sized Chartered Accountancy practice in New Delhi.
- **Audience:** founders, SME owners, salaried professionals, HNIs and NRIs who are
  anxious about tax and compliance and want someone steady.
- **Primary job:** turn a nervous visitor into a consultation request (form, call or WhatsApp).

## Pass 1 — first direction

| Axis | First idea |
|---|---|
| Colour | Navy `#101D32`, midnight `#172C46`, champagne `#C6A66B`, ivory `#F8F7F3`, slate `#64748B` |
| Type | Instrument Serif display + Inter body |
| Hero | Full-bleed photo of a glass office tower, headline over a dark overlay |
| Layout | Card grid for services, card grid for "why us", stat row with big numbers |
| Motion | Fade-and-slide-up on every section |

## Review — what read as generic, and what changed

1. **Glass-tower stock photo hero.** Every consulting template does this, and it says nothing
   about Delhi. → Replaced with a drawn **colonnade** inspired by Lutyens' Delhi and the
   Connaught Place arcades: an image of permanence and order that belongs to this city.
   It is SVG, so it loads instantly (good LCP) and needs no stock photography.
2. **Inter body.** Safe but anonymous. → **Manrope**: geometric, with open counters and
   clear tabular figures. That matters on a site full of dates, rupees and sections.
3. **Service card grid (12 identical cards).** → An **interactive service index**: a
   typographic list on the left, with a detail panel that changes as you hover, focus or
   tap. It reads like the contents page of an annual report.
4. **"Big number + small label" stat row.** → Experience is stated in sentences, plus one
   restrained credentials ledger with clearly marked sample values.
5. **Fade-up on every section.** → **One orchestrated moment:** the hero arches draw in
   and a band of dawn light rises behind them. Elsewhere, motion only answers the user
   (menu, service index, testimonials, form states). A gentle parallax drifts the hero
   arches on scroll. Everything honours `prefers-reduced-motion`.
6. **Template chrome** (tracked all-caps eyebrows, 01/02/03 everywhere, arrows on links).
   → Removed. Numbers appear only in "Our approach", which really is a sequence.
7. **Pure ivory + serif.** This risks the "cream editorial" cliché. → Navy leads; ivory is
   the reading surface; gold is used sparingly (hairlines, the arches, focus rings).

## Final tokens

| Token | Hex | Role |
|---|---|---|
| `ink` | `#101D32` | Primary dark surface, body text on light |
| `midnight` | `#172C46` | Raised dark surface |
| `champagne` | `#C6A66B` | Arches, hairlines, focus, primary button |
| `ivory` | `#F8F7F3` | Reading surface |
| `stone` | `#E7E2D6` | Quiet borders, panels on ivory |
| `slate` | `#56657A` | Secondary text (darkened from #64748B for AA contrast on ivory) |

**Type:** Instrument Serif (display, 400 only, no italics-for-emphasis) and Manrope
(UI and body, 400/500/600). Scale ≈ 1.25 ratio, fluid with `clamp()`. Body measure is
capped at 68ch.

**Radius:** 2px on inputs, 999px on buttons (pill = tactile, contrasts with the
architecture). No shadows except the sticky header.

## Layout concept

"An annual report with a door": left-aligned editorial grid (12 columns, generous left
margin on desktop), long measure-controlled text blocks, alternating ink and ivory bands.

```
HOME
┌────────────────────────────────────────────────┐
│ header: logo · nav · Book a consultation       │
├────────────────────────────────────────────────┤
│  Clarity in Finance.            ╭─╮╭─╮╭─╮╭─╮    │
│  Confidence in Every Decision.  │ ││ ││ ││ │    │  ink + arches + dawn
│  supporting text                │ ││ ││ ││ │    │
│  [Book a consultation] Explore  ╧═╧╧═╧╧═╧╧═╧    │
├────────────────────────────────────────────────┤
│ intro: large serif statement | short paragraph │  ivory
├────────────────────────────────────────────────┤
│ services index        │  detail panel          │  ivory
│ Income tax filing  ── │  title, summary,       │
│ GST …                 │  includes, link        │
├────────────────────────────────────────────────┤
│ why us: 4 principles in a 2×2 text grid        │  ink
├────────────────────────────────────────────────┤
│ industries: wrapped typographic list           │  ivory
├────────────────────────────────────────────────┤
│ approach 01→04 timeline                        │  stone
├────────────────────────────────────────────────┤
│ leadership monograms │ credentials ledger      │  ivory
├────────────────────────────────────────────────┤
│ testimonial (one at a time, marked sample)     │  ink
├────────────────────────────────────────────────┤
│ insights: feature + list                       │  ivory
├────────────────────────────────────────────────┤
│ consultation CTA with arch                     │  midnight
│ footer                                         │  ink
└────────────────────────────────────────────────┘
mobile: sticky bottom bar — Call · WhatsApp · Book
```

## Principles

- The colonnade is the one memorable thing; everything else stays quiet.
- Every rule, number and label carries information.
- Plain, specific copy in sentence case; CTAs name the action ("Book a consultation" →
  "Consultation requested").
- Sample content is always marked as sample, and nothing implies ICAI endorsement.
