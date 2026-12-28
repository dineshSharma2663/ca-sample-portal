"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import type { SiteImage } from "@/types";

/**
 * Full-bleed cinematic band: the photo drifts and slowly zooms while the headline
 * rises against it. Pinned feel without hijacking scroll.
 */
export function CityBand({ image, title, text }: { image: SiteImage; title: string; text: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.22, 1.08, 1]);
  const textY = useTransform(scrollYProgress, [0.15, 0.55], [80, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);

  return (
    <section ref={ref} aria-labelledby="city-title" className="relative isolate flex min-h-[82svh] items-end overflow-hidden bg-ink text-ivory">
      <motion.div className="absolute inset-x-0 -inset-y-[16%] -z-20" style={reduce ? undefined : { y, scale }}>
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-ink)_30%,transparent)_0%,color-mix(in_oklab,var(--color-ink)_20%,transparent)_40%,color-mix(in_oklab,var(--color-ink)_92%,transparent)_100%)]" />
      <Container className="pb-16 pt-40 lg:pb-24">
        <motion.div style={reduce ? undefined : { y: textY, opacity: textOpacity }} className="max-w-3xl">
          <h2 id="city-title" className="text-display">{title}</h2>
          <p className="mt-6 max-w-[50ch] text-lead text-ivory/85">{text}</p>
        </motion.div>
      </Container>
    </section>
  );
}
