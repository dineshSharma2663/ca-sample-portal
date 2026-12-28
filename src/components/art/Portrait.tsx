import Image from "next/image";
import { cn } from "@/lib/cn";
import type { SiteImage } from "@/types";

/**
 * Partner portrait in the brand's arched frame. Shows a photograph when one is
 * supplied, otherwise the partner's initials.
 */
export function Portrait({ name, photo, className }: { name: string; photo?: SiteImage; className?: string }) {
  const initials = name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(-2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className={cn(
        "group relative aspect-[4/5] overflow-hidden rounded-t-full bg-midnight text-champagne",
        "bg-[radial-gradient(120%_80%_at_50%_100%,color-mix(in_oklab,var(--color-champagne)_28%,transparent),transparent_60%)]",
        className,
      )}
    >
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover object-top grayscale-[35%] transition-[transform,filter] duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center font-display text-[clamp(3rem,7vw,4.5rem)] text-ivory/90">
          {initials}
        </span>
      )}
      <svg viewBox="0 0 200 250" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M10 250 V100 A90 90 0 0 1 190 100 V250" stroke="currentColor" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
