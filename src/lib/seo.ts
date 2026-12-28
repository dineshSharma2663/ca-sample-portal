import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = { title: string; description: string; path: string };

/** Builds consistent per-page metadata (canonical URL + Open Graph). */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.firmName}`,
      description,
      url: path,
      siteName: site.firmName,
      locale: site.locale,
      type: "website",
    },
  };
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}
