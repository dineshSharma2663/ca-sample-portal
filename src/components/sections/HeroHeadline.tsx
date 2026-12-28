"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Headline lines rise from behind a mask, then the supporting content follows. */
export function HeroHeadline({ id, lines, children }: { id: string; lines: string[]; children: ReactNode }) {
  const reduce = useReducedMotion();
  // As the visitor scrolls away, the hero copy lifts and dims: a soft "scene exit".
  const { scrollY } = useScroll();
  const exitY = useTransform(scrollY, [0, 600], [0, -70]);
  const exitOpacity = useTransform(scrollY, [0, 520], [1, 0.1]);
  return (
    <motion.div style={reduce ? undefined : { y: exitY, opacity: exitOpacity }}>
      <h1 id={id} className="text-display">
        {lines.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: EASE }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
