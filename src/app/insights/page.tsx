import Link from "next/link";
import { ArticleCover } from "@/components/art/ArticleCover";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { getArticles } from "@/features/insights/queries";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights: tax, GST and compliance guides",
  description: "Practical guides on income tax, GST, ROC compliance, startup finance and business advisory for Indian businesses and individuals.",
  path: "/insights",
});

export default function InsightsPage() {
  const [feature, ...rest] = getArticles();
  return (
    <>
      <PageHero title="Insights" intro="Short, practical notes on tax, GST, compliance and running a business in India." crumbs={[{ label: "Insights", href: "/insights" }]} />
      <Section labelledBy="latest-title">
        <h2 id="latest-title" className="sr-only">Latest articles</h2>
        {feature ? (
          <article className="group">
            <Link href={`/insights/${feature.slug}`} className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
              <ArticleCover article={feature} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/10] rounded-[2px] lg:col-span-7" />
              <div className="lg:col-span-5">
                <p className="text-[0.9rem] text-slate">{feature.category}, {formatDate(feature.publishedAt)}</p>
                <h3 className="mt-3 text-h2 decoration-champagne decoration-1 underline-offset-8 group-hover:underline">{feature.title}</h3>
                <p className="mt-4 text-lead text-slate">{feature.excerpt}</p>
              </div>
            </Link>
          </article>
        ) : null}

        <ul className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {rest.map((a) => (
            <li key={a.slug}>
              <article className="group">
                <Link href={`/insights/${a.slug}`} className="block">
                  <ArticleCover article={a} sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[16/8] rounded-[2px]" />
                  <p className="mt-5 text-[0.9rem] text-slate">{a.category}, {a.readingMinutes} min read</p>
                  <h3 className="mt-2 text-h3 decoration-champagne decoration-1 underline-offset-[6px] group-hover:underline">{a.title}</h3>
                  <p className="mt-2 text-slate">{a.excerpt}</p>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
