import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleArt } from "@/components/art/ArticleArt";
import { JsonLd } from "@/components/layout/JsonLd";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { Container } from "@/components/ui/Container";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { getImage } from "@/lib/images";
import { getArticle, getArticles, getRelatedArticles } from "@/features/insights/queries";
import { formatDate } from "@/lib/format";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import type { ArticleBlock } from "@/types";

/**
 * The whole page depends on the slug and every slug is prerendered, so a shared
 * Suspense shell would only flash a skeleton. Each link prefetches its own static page.
 */
export const instant = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.excerpt, path: `/insights/${slug}` });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = getRelatedArticles(slug);

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="bg-ink pb-16 pt-14 text-ivory sm:pt-20">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-10 text-[0.85rem] text-mist">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="hover:text-ivory">Home</Link></li>
                <li className="flex gap-2"><span aria-hidden="true">/</span><Link href="/insights" className="hover:text-ivory">Insights</Link></li>
              </ol>
            </nav>
            <p className="text-champagne">{article.category}</p>
            <h1 className="mt-4 text-h1 max-w-[22ch]">{article.title}</h1>
            <p className="mt-6 max-w-[56ch] text-lead text-mist">{article.excerpt}</p>
            <p className="tabular mt-8 text-[0.9rem] text-mist">
              {article.author}, {formatDate(article.publishedAt)}, {article.readingMinutes} min read
            </p>
          </Container>
        </header>

        <Container className="-mt-px">
          {article.image ? (
            <ParallaxImage image={getImage(article.image)} sizes="(min-width: 1400px) 1400px, 100vw" preload strength={0.12} className="aspect-[16/9] w-full sm:aspect-[21/8]" />
          ) : (
            <ArticleArt category={article.category} className="aspect-[21/7] w-full" />
          )}
        </Container>

        <Container className="py-16 lg:py-24">
          <div className="mx-auto max-w-[44rem] text-[1.12rem] leading-[1.75]">
            {article.body.map((block, i) => <Block key={i} block={block} />)}
          </div>
        </Container>
      </article>

      {related.length ? (
        <section aria-labelledby="related-title" className="border-t border-ink/10 py-16">
          <Container>
            <h2 id="related-title" className="text-h3">Keep reading</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {related.map((a) => (
                <li key={a.slug}>
                  <Link href={`/insights/${a.slug}`} className="group block border-t border-ink/15 pt-5">
                    <p className="text-[0.85rem] text-slate">{a.category}</p>
                    <p className="mt-2 font-display text-[1.6rem] leading-snug decoration-champagne decoration-1 underline-offset-[6px] group-hover:underline">{a.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <ConsultationCta title="Have a question about your own case?" text="Articles explain the general position. A short call explains yours." />

      <JsonLd data={[articleSchema(article), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: article.title, path: `/insights/${article.slug}` }])]} />
    </>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mb-4 mt-12 text-h3">{block.text}</h2>;
    case "p":
      return <p className="mb-6 text-ink/85">{block.text}</p>;
    case "list":
      return (
        <ul className="mb-8 grid gap-3 border-l border-champagne pl-6">
          {block.items.map((item) => <li key={item} className="text-ink/85">{item}</li>)}
        </ul>
      );
    case "note":
      return <aside className="mt-12 border-t border-ink/15 pt-6 text-[0.95rem] text-slate">{block.text}</aside>;
  }
}
