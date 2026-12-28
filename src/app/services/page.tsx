import Link from "next/link";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { PageHero } from "@/components/sections/PageHero";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Section } from "@/components/ui/Section";
import { getImage } from "@/lib/images";
import { groupServicesByCategory } from "@/features/services/queries";
import { pageMetadata } from "@/lib/seo";
import type { ServiceCategory } from "@/types";

export const metadata = pageMetadata({
  title: "Services: tax, GST, audit and advisory",
  description: "Income tax filing, GST, tax planning, statutory and internal audit, bookkeeping, company registration, ROC compliance, startup advisory, virtual CFO and NRI taxation in Delhi.",
  path: "/services",
});

const categoryImage: Record<ServiceCategory, string> = {
  Tax: "taxDocuments",
  Assurance: "signing",
  Corporate: "officeHall",
  Advisory: "boardroom",
};

const categoryIntro: Record<ServiceCategory, string> = {
  Tax: "Returns, planning and representation for individuals, businesses and NRIs.",
  Assurance: "Independent audits and reviews that management and lenders can rely on.",
  Corporate: "Setting up companies and keeping them compliant, month by month.",
  Advisory: "Senior advice for growth, fundraising and the big decisions.",
};

export default function ServicesPage() {
  const groups = groupServicesByCategory();
  return (
    <>
      <PageHero
        title="Services"
        intro="Twelve services in four practice areas. Every engagement has a named partner and a written scope."
        crumbs={[{ label: "Services", href: "/services" }]}
      />
      {(Object.keys(groups) as ServiceCategory[]).map((cat, i) => (
        <Section key={cat} tone={i % 2 === 1 ? "stone" : "ivory"} labelledBy={`cat-${cat}`} className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 id={`cat-${cat}`} className="text-h2">{cat}</h2>
              <p className="mt-4 max-w-sm text-slate">{categoryIntro[cat]}</p>
              <ParallaxImage image={getImage(categoryImage[cat])} sizes="(min-width: 1024px) 30vw, 100vw" strength={0.12} className="mt-8 aspect-[4/3] lg:aspect-[4/5]" />
            </div>
            <ul className="border-t border-ink/15 lg:col-span-7 lg:col-start-6">
              {groups[cat].map((s) => (
                <li key={s.slug} className="border-b border-ink/15">
                  <Link href={`/services/${s.slug}`} className="group grid gap-2 py-7 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                    <span>
                      <span className="block font-display text-[1.9rem] leading-tight transition-colors group-hover:text-champagne-deep">{s.title}</span>
                      <span className="mt-2 block max-w-[52ch] text-slate">{s.summary}</span>
                    </span>
                    <span className="text-[0.9rem] font-medium underline decoration-champagne/0 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-champagne">
                      Details
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}
      <ConsultationCta title="Not sure which service you need?" text="Describe your situation and we'll tell you what applies, what doesn't, and what it would cost." />
    </>
  );
}
