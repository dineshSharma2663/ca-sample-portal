import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ApproachStep } from "@/types";

/** A genuine sequence, so it's the one place numbered markers are used. */
export function Approach({ steps }: { steps: ApproachStep[] }) {
  return (
    <Section tone="stone" labelledBy="approach-title">
      <Reveal>
        <SectionHeading id="approach-title" title="How an engagement runs" intro="Four steps, the same for a single return or a year-long audit." />
      </Reveal>
      <ol className="relative mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden="true" className="rule-gold absolute left-0 right-0 top-[1.15rem] hidden lg:block" />
        {steps.map((step, i) => (
          <li key={step.title} className="relative">
            <span className="tabular relative inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-champagne bg-stone px-2 text-[0.85rem] font-medium text-champagne-deep">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-h3">{step.title}</h3>
            <p className="mt-3 max-w-xs leading-relaxed text-slate">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
