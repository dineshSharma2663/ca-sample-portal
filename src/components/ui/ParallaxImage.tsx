"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { SiteImage } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  image: SiteImage;
  className?: string;
  /** next/image sizes hint. */
  sizes: string;
  /** Load early: use for the largest image above the fold. */
  preload?: boolean;
  /** How far the photo drifts against the scroll, as a fraction of its height. */
  strength?: number;
  /** Open like a curtain the first time it enters the viewport. */
  reveal?: boolean;
  /** Tint over the photo so type can sit on it. */
  overlay?: "none" | "soft" | "strong";
  children?: React.ReactNode;
};

/**
 * A photograph that drifts slightly slower than the page (parallax) and opens with a
 * clip-path reveal. Falls back to a still image under prefers-reduced-motion.
 */
export function ParallaxImage({ image, className, sizes, preload, strength = 0.1, reveal = true, overlay = "none", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-strength * 100}%`, `${strength * 100}%`]);
  const bleed = `${-strength * 100 - 2}%`;

  return (
    <motion.div
      ref={ref}
      className={cn("relative isolate overflow-hidden bg-midnight", className)}
      initial={reveal && !reduce ? { clipPath: "inset(10% 6% 10% 6%)" } : false}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.div className="absolute inset-x-0" style={{ top: bleed, bottom: bleed, y: reduce ? 0 : y }}>
        <motion.div
          className="relative h-full w-full"
          initial={reveal && !reduce ? { scale: 1.18 } : false}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={preload} className="object-cover" />
        </motion.div>
      </motion.div>
      {overlay !== "none" ? (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0",
            overlay === "soft"
              ? "bg-[linear-gradient(180deg,transparent_40%,color-mix(in_oklab,var(--color-ink)_75%,transparent))]"
              : "bg-[linear-gradient(90deg,color-mix(in_oklab,var(--color-ink)_88%,transparent)_0%,color-mix(in_oklab,var(--color-ink)_55%,transparent)_55%,color-mix(in_oklab,var(--color-ink)_25%,transparent))]",
          )}
        />
      ) : null}
      {children ? <div className="relative">{children}</div> : null}
    </motion.div>
  );
}
