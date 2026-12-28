"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { cn } from "@/lib/cn";
import { getImage } from "@/lib/images";
import type { Industry, Service } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

type Item = Industry & { services: Pick<Service, "slug" | "title">[] };

/**
 * Cinematic industries section. On large screens a photograph stays pinned while
 * the industries scroll past; each one that reaches the middle of the screen takes
 * over the frame with a slow cross-zoom. A gold rail tracks progress. On phones,
 * each industry gets its own parallax photo.
 */
export function IndustryShowcase({ items }: { items: Item[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const drift = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const current = items[active];

  return (
    <section ref={sectionRef} aria-labelledby="industries-title" className="relative bg-ink text-ivory">
      <Container className="pt-20 sm:pt-24 lg:pt-32">
        <div className="max-w-3xl">
          <h2 id="industries-title" className="text-h2">Industries we know well</h2>
          <p className="mt-5 text-lead text-mist">Sector experience means fewer basic questions and better ones.</p>
        </div>
      </Container>

      <Container className="pb-20 sm:pb-24 lg:pb-32">
        <div className="mt-14 lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Pinned frame (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)] h-[calc(100svh-var(--header-h)-4rem)]">
              <div className="relative h-full overflow-hidden rounded-[2px]">
                <motion.div className="absolute -inset-y-[6%] inset-x-0" style={reduce ? undefined : { y: drift }}>
                  {/* All photos stay mounted so they preload; only the active one is visible. */}
                  {items.map((item, i) => (
                    <motion.div
                      key={item.slug}
                      className="absolute inset-0"
                      initial={false}
                      animate={i === active ? { opacity: 1, scale: 1.02 } : { opacity: 0, scale: reduce ? 1.02 : 1.14 }}
                      transition={{ duration: 1.2, ease: EASE }}
                    >
                      <Image src={getImage(item.image).src} alt={i === active ? getImage(item.image).alt : ""} fill sizes="50vw" className="object-cover" />
                    </motion.div>
                  ))}
                </motion.div>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,color-mix(in_oklab,var(--color-ink)_85%,transparent))]" />

                <div className="absolute inset-x-8 bottom-8 flex items-end justify-between gap-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={current?.slug}
                      className="font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-none"
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      {current?.name}
                    </motion.p>
                  </AnimatePresence>
                  <p className="tabular shrink-0 text-[0.9rem] text-ivory/80" aria-hidden="true">
                    {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </p>
                </div>
              </div>

              {/* Progress rail */}
              <div aria-hidden="true" className="absolute -right-5 top-0 h-full w-px bg-ivory/15">
                <motion.div className="h-full w-px origin-top bg-champagne" style={{ scaleY: progress }} />
              </div>
            </div>
          </div>

          {/* Scrolling list */}
          <ol className="lg:col-span-5 lg:col-start-8">
            {items.map((item, i) => (
              <IndustryRow key={item.slug} item={item} index={i} isActive={i === active} onActive={() => setActive(i)} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function IndustryRow({ item, index, isActive, onActive }: { item: Item; index: number; isActive: boolean; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  // "Active" when the row crosses the middle band of the viewport.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);

  return (
    <li ref={ref} className="border-t border-ivory/12 py-12 first:border-t-0 first:pt-0 lg:flex lg:min-h-[62svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0">
      <ParallaxImage image={getImage(item.image)} sizes="100vw" strength={0.12} className="mb-8 aspect-[16/10] lg:hidden" />
      <p className="tabular text-[0.9rem] text-champagne lg:hidden">{String(index + 1).padStart(2, "0")}</p>
      <h3
        className={cn(
          "mt-2 font-display text-[2.2rem] leading-tight transition-[color,opacity] duration-700 lg:mt-0 lg:text-[3rem]",
          isActive ? "lg:text-ivory" : "lg:text-ivory/30",
        )}
      >
        {item.name}
      </h3>
      <div className={cn("transition-opacity duration-700", isActive ? "lg:opacity-100" : "lg:opacity-35")}>
        <p className="mt-4 max-w-[46ch] text-lead text-mist">{item.summary}</p>
        <ul className="mt-6 grid gap-2 text-[0.95rem] text-ivory/85">
          {item.challenges.map((c) => (
            <li key={c} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-champagne" />
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.95rem]">
          {item.services.map((s, i) => (
            <span key={s.slug}>
              {i > 0 ? ", " : ""}
              <Link href={`/services/${s.slug}`} className="underline decoration-champagne/50 underline-offset-4 hover:decoration-champagne">
                {s.title}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </li>
  );
}
