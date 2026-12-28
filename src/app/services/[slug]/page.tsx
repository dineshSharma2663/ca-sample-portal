import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/JsonLd";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { industries } from "@/content/firm";
import { getService, getServices } from "@/features/services/queries";
import { contactLinks } from "@/lib/contact";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { lowerFirst } from "@/lib/format";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

/**
 * The whole page depends on the slug and every slug is prerendered, so a shared
 * Suspense shell would only flash a skeleton. Each link prefetches its own static page.
 */
export const instant = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.seo.title, description: service.seo.description, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getServices().filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);
  const relevantIndustries = industries.filter((i) => i.relatedServices.includes(service.slug));

  return (
    <>
      <PageHero
        title={service.title}
        intro={service.description}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title, href: `/services/${service.slug}` }]}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href={`/contact?service=${service.slug}#consultation`} size="lg">Ask about {lowerFirst(service.title)}</Button>
          {site.features.showWhatsApp ? (
            <Button href={contactLinks.whatsappFor(lowerFirst(service.title))} variant="outline-light" size="lg">WhatsApp us</Button>
          ) : null}
        </div>
      </PageHero>

      <div className="relative bg-ivory">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
        <Container className="relative">
          <ParallaxImage image={getImage(service.image)} sizes="(min-width: 1400px) 1300px, 100vw" preload strength={0.1} className="aspect-[16/10] sm:aspect-[21/9]" />
        </Container>
      </div>

      <Section labelledBy="included-title">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="grid gap-16 lg:col-span-7">
            <div>
              <h2 id="included-title" className="text-h2">What&rsquo;s included</h2>
              <ul className="mt-8 border-t border-ink/15">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-ink/15 py-4 text-[1.05rem]">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-4 shrink-0 bg-champagne" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {service.documents ? (
              <div>
                <h2 className="text-h3">Documents to keep ready</h2>
                <ul className="mt-6 grid gap-2 text-slate sm:grid-cols-2">
                  {service.documents.map((d) => (
                    <li key={d} className="flex gap-3"><span aria-hidden="true" className="text-champagne-deep">·</span>{d}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.9rem] text-slate">Please share documents only through the secure link we send you, not through the website form.</p>
              </div>
            ) : null}

            <div>
              <h2 className="text-h3">Questions clients ask</h2>
              <div className="mt-6 border-t border-ink/15">
                {service.faqs.map((f) => (
                  <details key={f.question} className="group border-b border-ink/15">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.1rem] font-medium [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                        <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                        <span className="absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                      </span>
                    </summary>
                    <p className="pb-6 pr-10 leading-relaxed text-slate">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="sticky top-[calc(var(--header-h)+2rem)] grid gap-10">
              <div className="bg-ink p-8 text-ivory">
                <h2 className="font-display text-[1.6rem]">Who this is for</h2>
                <ul className="mt-5 grid gap-2.5 text-mist">
                  {service.forWhom.map((w) => (
                    <li key={w} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-champagne" />{w}</li>
                  ))}
                </ul>
                <Button href={`/contact?service=${service.slug}#consultation`} className="mt-8 w-full">Book a consultation</Button>
                <a href={contactLinks.tel} className="tabular mt-4 block text-center text-[0.95rem] text-ivory/80 hover:text-ivory">or call {site.contact.phoneDisplay}</a>
              </div>

              {relevantIndustries.length ? (
                <div>
                  <h2 className="font-display text-[1.4rem]">Industries</h2>
                  <p className="mt-3 text-slate">
                    {relevantIndustries.map((ind, i) => (
                      <span key={ind.slug}>
                        {i > 0 ? ", " : ""}
                        <Link href={`/industries#${ind.slug}`} className="underline decoration-ink/25 underline-offset-4 hover:decoration-champagne">{ind.name}</Link>
                      </span>
                    ))}
                  </p>
                </div>
              ) : null}

              {related.length ? (
                <div>
                  <h2 className="font-display text-[1.4rem]">Related services</h2>
                  <ul className="mt-3 grid gap-2">
                    {related.map((r) => (
                      <li key={r.slug}><Link href={`/services/${r.slug}`} className="underline decoration-ink/25 underline-offset-4 hover:decoration-champagne">{r.title}</Link></li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </Section>

      <ConsultationCta topic={service.slug} title={`Talk to us about ${lowerFirst(service.title)}`} />

      <JsonLd
        data={[
          serviceSchema(service),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
    </>
  );
}
