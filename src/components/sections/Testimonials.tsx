"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SampleTag } from "@/components/ui/SampleTag";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

/** One voice at a time. Every sample quote is labelled as such. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const current = items[index];
  if (!current) return null;

  return (
    <section aria-labelledby="testimonials-title" className="bg-ink py-20 text-ivory sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 id="testimonials-title" className="text-h3 text-champagne">In clients&rsquo; words</h2>
            <p className="mt-3 max-w-[26ch] text-[0.9rem] text-mist">
              Illustrative quotes for this demo. A real firm should check ICAI guidance before publishing testimonials.
            </p>
          </div>

          <figure className="lg:col-span-8 lg:col-start-5" aria-live="polite">
            <div className="min-h-[13rem] sm:min-h-[11rem]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  className="font-display text-[clamp(1.7rem,1.2rem+2vw,2.9rem)] leading-[1.18]"
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  &ldquo;{current.quote}&rdquo;
                </motion.blockquote>
              </AnimatePresence>
            </div>
            <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-mist">
              <span className="text-ivory">{current.attribution}</span>
              <span aria-hidden="true" className="h-px w-6 bg-champagne/60" />
              <span>{current.context}</span>
              {current.isSample ? <SampleTag className="ml-1 text-champagne" /> : null}
            </figcaption>

            <div className="mt-10 flex gap-2" role="group" aria-label="Choose a testimonial">
              {items.map((t, i) => (
                <button
                  key={t.context}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show quote ${i + 1} of ${items.length}`}
                  aria-pressed={i === index}
                  className="group flex h-11 items-center px-1"
                >
                  <span className={cn("block h-px transition-all duration-500", i === index ? "w-14 bg-champagne" : "w-8 bg-ivory/30 group-hover:bg-ivory/70")} />
                </button>
              ))}
            </div>
          </figure>
        </div>
      </Container>
    </section>
  );
}
