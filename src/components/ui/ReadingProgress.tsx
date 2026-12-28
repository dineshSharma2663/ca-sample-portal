"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin gold bar under the header showing how far through the article you are. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[45] h-[3px] origin-left bg-champagne"
      style={{ scaleX }}
    />
  );
}
