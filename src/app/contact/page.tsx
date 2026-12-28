import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { ConsultationForm } from "@/features/consultation/ConsultationForm";
import { getServices } from "@/features/services/queries";
import { contactLinks, formatAddress } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact and book a consultation",
  description: `Book a consultation with ${site.firmName}, Chartered Accountants in ${site.contact.address.locality}, ${site.contact.address.city}. Call, WhatsApp or send an enquiry.`,
  path: "/contact",
});

export default function ContactPage() {
  const serviceOptions = getServices().map((s) => ({ value: s.slug, label: s.title }));
  return (
    <>
      <PageHero
        title="Book a consultation"
        intro="Tell us a little about what you need. A partner will call you back within one working day."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <Section labelledBy="consultation-title" id="consultation">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="consultation-title" className="text-h2">Consultation request</h2>
            <p className="mt-4 max-w-[52ch] text-slate">The first conversation is about understanding your situation. There&rsquo;s no charge and no obligation.</p>
            <div className="mt-10">
              <ConsultationForm serviceOptions={serviceOptions} />
            </div>
          </div>

          <aside aria-label="Other ways to reach us" className="lg:col-span-4 lg:col-start-9">
            <div className="grid gap-10 border-t border-ink/15 pt-8">
              <ContactBlock title="Call">
                <a href={contactLinks.tel} className="tabular text-[1.2rem] underline decoration-champagne underline-offset-[6px]">{site.contact.phoneDisplay}</a>
              </ContactBlock>
              {site.features.showWhatsApp ? (
                <ContactBlock title="WhatsApp">
                  <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[1.2rem] underline decoration-champagne underline-offset-[6px]">Message us on WhatsApp</a>
                </ContactBlock>
              ) : null}
              <ContactBlock title="Email">
                <a href={contactLinks.mailto} className="break-all text-[1.2rem] underline decoration-champagne underline-offset-[6px]">{site.contact.email}</a>
              </ContactBlock>
              <ContactBlock title="Office">
                <address className="not-italic leading-relaxed">{formatAddress()}</address>
                <ul className="tabular mt-3 grid gap-1 text-[0.95rem] text-slate">
                  {site.contact.hours.map((h) => (
                    <li key={h.days}>{h.days}: {h.opens}–{h.closes}</li>
                  ))}
                </ul>
              </ContactBlock>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="stone" labelledBy="map-title" className="py-16 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h2 id="map-title" className="text-h3">Find the office</h2>
            <p className="mt-3 text-slate">{formatAddress()}</p>
            <a href={site.contact.mapLink} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block font-medium underline decoration-champagne underline-offset-[6px]">Open in Google Maps</a>
          </div>
          <div className="lg:col-span-8">
            {site.contact.mapEmbedUrl ? (
              <iframe title={`Map showing ${site.firmName}`} src={site.contact.mapEmbedUrl} loading="lazy" className="aspect-[16/9] w-full rounded-[2px] border-0" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <MapPlaceholder />
            )}
          </div>
        </div>
      </Section>
    </>
  );
}

function ContactBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-[1.4rem] text-champagne-deep">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

/** Shown until a Google Maps embed URL is added to config. */
function MapPlaceholder() {
  return (
    <div className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-[2px] bg-ink text-center text-mist">
      <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="var(--color-champagne)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <circle cx="50%" cy="50%" r="90" fill="none" stroke="var(--color-champagne)" strokeWidth="0.75" />
        <circle cx="50%" cy="50%" r="150" fill="none" stroke="var(--color-champagne)" strokeWidth="0.5" />
      </svg>
      <div className="relative px-6">
        <p className="font-display text-[1.6rem] text-ivory">Map placeholder</p>
        <p className="mt-2 text-[0.9rem]">Add a Google Maps embed URL in <code>src/config/site.ts</code> to show the live map.</p>
      </div>
    </div>
  );
}
