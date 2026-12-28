import { articles } from "@/content/insights";
import type { Article } from "@/types";

/** Read access to articles, newest first. Replace with a CMS client later. */
export function getArticles(): Article[] {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 2): Article[] {
  const current = getArticle(slug);
  const rest = getArticles().filter((a) => a.slug !== slug);
  const sameCategory = rest.filter((a) => a.category === current?.category);
  return [...sameCategory, ...rest.filter((a) => !sameCategory.includes(a))].slice(0, limit);
}
