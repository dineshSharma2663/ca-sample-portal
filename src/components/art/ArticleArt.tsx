import type { ArticleCategory } from "@/types";
import { cn } from "@/lib/cn";

/**
 * Generated cover art for articles: a composition of arches whose arrangement
 * differs by category, so covers vary without stock photography.
 */
const layouts: Record<ArticleCategory, { count: number; offset: number; tone: string }> = {
  "Income tax": { count: 3, offset: 0, tone: "bg-midnight" },
  GST: { count: 5, offset: 18, tone: "bg-ink" },
  Compliance: { count: 4, offset: 8, tone: "bg-midnight" },
  "Startup finance": { count: 2, offset: 30, tone: "bg-ink" },
  "Business advisory": { count: 6, offset: 4, tone: "bg-midnight" },
};

export function ArticleArt({ category, className }: { category: ArticleCategory; className?: string }) {
  const { count, offset, tone } = layouts[category];
  const width = 400 / count;
  return (
    <div className={cn("relative overflow-hidden text-champagne", tone, className)} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_70%_110%,color-mix(in_oklab,var(--color-champagne)_30%,transparent),transparent_65%)]" />
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" fill="none">
        {Array.from({ length: count }, (_, i) => {
          const x = i * width + width * 0.14;
          const w = width * 0.72;
          const r = w / 2;
          const spring = 120 + ((i * offset) % 40);
          return (
            <g key={i} stroke="currentColor" strokeLinecap="round">
              <path d={`M${x} 260 V${spring} A${r} ${r} 0 0 1 ${x + w} ${spring} V260`} strokeOpacity="0.75" />
              <path d={`M${x + 8} 260 V${spring + 3} A${r - 8} ${r - 8} 0 0 1 ${x + w - 8} ${spring + 3} V260`} strokeOpacity="0.3" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
