import Link from "next/link";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { PageHero } from "@/components/sections/PageHero";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { industries } from "@/content/firm";
import { getServicesBySlugs } from "@/features/services/queries";
import { cn } from "@/lib/cn";
import { getImage } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries we serve",
  description: "Chartered Accountants for startups, e-commerce, manufacturing, real estate, professional services, retail and technology businesses in Delhi NCR.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries we serve"
        intro="Each sector has its own pressure points. Here's where we see them, and how we help."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      />
      <Section labelledBy="industry-list" className="pt-12 sm:pt-16 lg:pt-20">
        <h2 id="industry-list" className="sr-only">Industries</h2>
        <ul className="grid gap-24 lg:gap-36">
          {industries.map((ind, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={ind.slug} id={ind.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
                <ParallaxImage
                  image={getImage(ind.image)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  strength={0.14}
                  className={cn("aspect-[4/3] lg:col-span-6", flip && "lg:order-2 lg:col-start-7")}
                />
                <Reveal className={cn("lg:col-span-5", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
                  <p className="tabular text-[0.9rem] text-champagne-deep">{String(i + 1).padStart(2, "0")} of {String(industries.length).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-h2">{ind.name}</h3>
                  <p className="mt-4 text-lead text-slate">{ind.summary}</p>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h4 className="font-medium">Common challenges</h4>
                      <ul className="mt-3 grid gap-2 text-[0.95rem] text-slate">
                        {ind.challenges.map((c) => (
                          <li key={c} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-champagne" />{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium">How we help</h4>
                      <ul className="mt-3 grid gap-2 text-[0.95rem]">
                        {getServicesBySlugs(ind.relatedServices).map((s) => (
                          <li key={s.slug}><Link href={`/services/${s.slug}`} className="underline decoration-ink/25 underline-offset-4 hover:decoration-champagne">{s.title}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>
      <ConsultationCta title="Working in another sector?" text="These are the industries we see most often, not the only ones. Tell us about your business." />
    </>
  );
}
