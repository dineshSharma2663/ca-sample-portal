import type { MetadataRoute } from "next";
import { getArticles } from "@/features/insights/queries";
import { getServices } from "@/features/services/queries";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/services", "/industries", "/insights", "/contact", "/privacy"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
  const services = getServices().map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 }));
  const articles = getArticles().map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: a.publishedAt, priority: 0.6 }));
  return [...pages, ...services, ...articles];
}
