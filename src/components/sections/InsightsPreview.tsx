import Link from "next/link";
import { ArticleCover } from "@/components/art/ArticleCover";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/format";
import type { Article } from "@/types";

export function InsightsPreview({ articles }: { articles: Article[] }) {
  const [feature, ...rest] = articles;
  if (!feature) return null;
  return (
    <Section labelledBy="insights-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <SectionHeading id="insights-title" title="Latest insights" intro="Short, practical notes on tax, GST and running a business in India." />
        </Reveal>
        <Button href="/insights" variant="outline">All insights</Button>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <article className="group lg:col-span-7">
          <Link href={`/insights/${feature.slug}`} className="block">
            <ArticleCover article={feature} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/9] rounded-[2px]" />
            <p className="mt-6 text-[0.9rem] text-slate">{feature.category}, {formatDate(feature.publishedAt)}</p>
            <h3 className="mt-2 text-h3 max-w-[28ch] decoration-champagne decoration-1 underline-offset-[6px] group-hover:underline">{feature.title}</h3>
            <p className="mt-3 max-w-[60ch] text-slate">{feature.excerpt}</p>
          </Link>
        </article>

        <ul className="border-t border-ink/15 lg:col-span-4 lg:col-start-9">
          {rest.slice(0, 3).map((a) => (
            <li key={a.slug} className="border-b border-ink/15">
              <Link href={`/insights/${a.slug}`} className="group block py-6">
                <p className="text-[0.85rem] text-slate">{a.category}, {a.readingMinutes} min read</p>
                <h3 className="mt-2 font-display text-[1.45rem] leading-snug decoration-champagne decoration-1 underline-offset-[5px] group-hover:underline">{a.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
