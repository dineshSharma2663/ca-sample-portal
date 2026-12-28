import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

export type Tone = "ivory" | "stone" | "ink" | "midnight";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-ink",
  stone: "bg-stone text-ink",
  ink: "bg-ink text-ivory",
  midnight: "bg-midnight text-ivory",
};

type SectionProps = {
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
};

/** A full-width band with consistent vertical rhythm. */
export function Section({ tone = "ivory", id, labelledBy, className, containerClassName, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} data-tone={tone} className={cn("relative py-20 sm:py-24 lg:py-32", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function isDark(tone: Tone) {
  return tone === "ink" || tone === "midnight";
}
