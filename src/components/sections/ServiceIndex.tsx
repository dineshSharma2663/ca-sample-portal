"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { lowerFirst } from "@/lib/format";
import { getImage } from "@/lib/images";
import type { Service, ServiceCategory } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;
type Filter = ServiceCategory | "All";

/**
 * The service index: a typographic list with a detail panel, like the contents
 * page of an annual report. Desktop previews on hover/focus; phones expand inline.
 */
export function ServiceIndex({ services, categories }: { services: Service[]; categories: readonly ServiceCategory[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? services : services.filter((s) => s.category === filter);
  const [activeSlug, setActiveSlug] = useState<string | undefined>(services[0]?.slug);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const active = visible.find((s) => s.slug === activeSlug) ?? visible[0];
  const panelId = useId();
  const reduce = useReducedMotion();

  const choose = (f: Filter) => {
    setFilter(f);
    const first = f === "All" ? services[0] : services.find((s) => s.category === f);
    setActiveSlug(first?.slug);
    setOpenSlug(null);
  };

  return (
    <div>
      <div role="group" aria-label="Filter services" className="-mx-1 flex flex-wrap gap-2">
        {(["All", ...categories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => choose(f)}
            className={cn(
              "h-10 rounded-full border px-4 text-[0.9rem] transition-colors duration-300",
              filter === f ? "border-ink bg-ink text-ivory" : "border-ink/15 text-ink/75 hover:border-ink/50 hover:text-ink",
            )}
          >
            {f === "All" ? "All services" : f}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <ul className="border-t border-ink/12 lg:col-span-6">
          {visible.map((s) => {
            const isActive = active?.slug === s.slug;
            const isOpen = openSlug === s.slug;
            return (
              <li key={s.slug} className="border-b border-ink/12">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${panelId}-${s.slug}`}
                  onMouseEnter={() => setActiveSlug(s.slug)}
                  onFocus={() => setActiveSlug(s.slug)}
                  onClick={() => setOpenSlug(isOpen ? null : s.slug)}
                  className="group relative flex w-full items-baseline justify-between gap-6 py-5 text-left lg:py-6"
                >
                  <span
                    className={cn(
                      "font-display text-[1.65rem] leading-tight transition-[color,transform] duration-500 ease-[var(--ease-out-quint)] sm:text-[1.9rem]",
                      isActive ? "lg:translate-x-3 lg:text-ink" : "lg:text-ink/55",
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="shrink-0 text-[0.85rem] text-slate">{s.category}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="service-marker"
                      className="absolute left-0 top-1/2 hidden h-8 w-px -translate-y-1/2 bg-champagne lg:block"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  ) : null}
                </button>

                {/* Phones and tablets: inline detail */}
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`${panelId}-${s.slug}`}
                      className="overflow-hidden lg:hidden"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <ServiceDetail service={s} compact />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Desktop: sticky detail panel */}
        <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)] overflow-hidden rounded-[2px] bg-ink text-ivory" aria-live="polite">
            <div className="relative aspect-[16/9] overflow-hidden">
              <AnimatePresence initial={false}>
                {active ? (
                  <motion.div
                    key={active.slug}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                  >
                    <Image src={getImage(active.image).src} alt={getImage(active.image).alt} fill sizes="40vw" className="object-cover" />
                  </motion.div>
                ) : null}
              </AnimatePresence>
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,var(--color-ink))]" />
            </div>
            <div className="min-h-[22rem] px-10 pb-10">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.slug}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <ServiceDetail service={active} />
                </motion.div>
              ) : null}
            </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceDetail({ service, compact }: { service: Service; compact?: boolean }) {
  return (
    <div className={compact ? "pb-7 pr-2" : ""}>
      {!compact ? <h3 className="text-h3 text-ivory">{service.title}</h3> : null}
      <p className={cn("leading-relaxed", compact ? "text-slate" : "mt-4 text-mist")}>{service.description}</p>
      <ul className={cn("mt-6 grid gap-2.5 text-[0.95rem]", compact ? "text-ink" : "text-ivory/90")}>
        {service.includes.slice(0, 4).map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-champagne" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        {compact ? (
          <Link href={`/services/${service.slug}`} className="font-medium underline decoration-champagne underline-offset-[6px]">
            Read about {lowerFirst(service.title)}
          </Link>
        ) : (
          <>
            <Button href={`/services/${service.slug}`}>View service</Button>
            <Button href={`/contact?service=${service.slug}#consultation`} variant="quiet" className="text-ivory">
              Ask about this
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
