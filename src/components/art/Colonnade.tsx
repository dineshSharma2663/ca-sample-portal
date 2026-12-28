"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useId } from "react";

/**
 * The site's signature image: a colonnade drawn in gold line, after the arcades of
 * Lutyens' Delhi and Connaught Place. Pure SVG, so it costs no image download.
 *
 * Motion: one orchestrated entrance (arches draw in, dawn light rises), then a slow
 * parallax drift on scroll. All of it is skipped under prefers-reduced-motion.
 */

type Arch = { x: number; w: number; spring: number; base: number };

function archPath({ x, w, spring, base }: Arch) {
  const r = w / 2;
  return `M ${x} ${base} L ${x} ${spring} A ${r} ${r} 0 0 1 ${x + w} ${spring} L ${x + w} ${base}`;
}

const FRONT: Arch[] = Array.from({ length: 4 }, (_, i) => ({ x: 70 + i * 205, w: 165, spring: 380, base: 940 }));
const INNER: Arch[] = FRONT.map((a) => ({ x: a.x + 14, w: a.w - 28, spring: a.spring + 6, base: 940 }));
const BACK: Arch[] = Array.from({ length: 6 }, (_, i) => ({ x: 20 + i * 150, w: 112, spring: 470, base: 940 }));

const EASE = [0.22, 1, 0.36, 1] as const;

export function Colonnade({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 90]);
  const lightDrift = useTransform(scrollY, [0, 900], [0, reduce ? 0 : -40]);

  const draw = (delay: number, duration = 2.2) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { pathLength: { duration, delay, ease: EASE }, opacity: { duration: 0.4, delay } },
        };

  return (
    <motion.div aria-hidden="true" className={className} style={{ y: drift }}>
      <svg viewBox="0 0 900 940" className="h-full w-full" fill="none" preserveAspectRatio="xMidYMax meet">
        <defs>
          <radialGradient id={`dawn-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-champagne)" stopOpacity="0.55" />
            <stop offset="45%" stopColor="var(--color-champagne)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--color-champagne)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`fade-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" />
            <stop offset="78%" stopColor="white" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`mask-${uid}`}>
            <rect width="900" height="940" fill={`url(#fade-${uid})`} />
          </mask>
        </defs>

        {/* Dawn light rising behind the arcade */}
        <motion.g style={{ y: lightDrift }}>
          <motion.ellipse
            cx="450"
            rx="470"
            ry="380"
            fill={`url(#dawn-${uid})`}
            initial={reduce ? false : { cy: 860, opacity: 0 }}
            animate={{ cy: 560, opacity: 1 }}
            transition={{ duration: 3.2, delay: 0.2, ease: EASE }}
          />
        </motion.g>

        <g mask={`url(#mask-${uid})`} stroke="var(--color-champagne)" strokeLinecap="round">
          {/* Back row: deeper in the arcade */}
          <g strokeWidth="1" opacity="0.32">
            {BACK.map((a, i) => (
              <motion.path key={`b${i}`} d={archPath(a)} {...draw(0.9 + i * 0.08, 2.4)} />
            ))}
          </g>

          {/* Cornice and entablature */}
          <g strokeWidth="1.1" opacity="0.7">
            <motion.path d="M 30 250 L 870 250" {...draw(0.3, 1.6)} />
            <motion.path d="M 30 268 L 870 268" {...draw(0.4, 1.6)} />
            <motion.path d="M 50 292 L 850 292" {...draw(0.5, 1.6)} />
          </g>

          {/* Front arches, outer and inner moulding */}
          <g strokeWidth="1.6">
            {FRONT.map((a, i) => (
              <motion.path key={`f${i}`} d={archPath(a)} {...draw(0.55 + i * 0.12)} />
            ))}
          </g>
          <g strokeWidth="0.9" opacity="0.55">
            {INNER.map((a, i) => (
              <motion.path key={`i${i}`} d={archPath(a)} {...draw(0.75 + i * 0.12)} />
            ))}
          </g>

          {/* Keystones */}
          <g fill="var(--color-champagne)" stroke="none">
            {FRONT.map((a, i) => {
              const cx = a.x + a.w / 2;
              const top = a.spring - a.w / 2;
              return (
                <motion.path
                  key={`k${i}`}
                  d={`M ${cx} ${top - 9} L ${cx + 6} ${top} L ${cx} ${top + 9} L ${cx - 6} ${top} Z`}
                  initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.9 + i * 0.1, ease: EASE }}
                  style={{ transformOrigin: `${cx}px ${top}px` }}
                />
              );
            })}
          </g>
        </g>
      </svg>
    </motion.div>
  );
}
