import Image from "next/image";
import { cn } from "@/lib/cn";
import { getImage } from "@/lib/images";
import type { Article } from "@/types";
import { ArticleArt } from "./ArticleArt";

/** Article photo with a slow zoom on hover, or generated arch art when there's no photo. */
export function ArticleCover({ article, className, sizes }: { article: Article; className?: string; sizes: string }) {
  if (!article.image) return <ArticleArt category={article.category} className={className} />;
  const img = getImage(article.image);
  return (
    <div className={cn("relative overflow-hidden bg-midnight", className)}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.05]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,color-mix(in_oklab,var(--color-ink)_45%,transparent))]" />
    </div>
  );
}
