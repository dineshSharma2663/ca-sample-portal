import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Principle } from "@/types";

export function WhyUs({ principles }: { principles: Principle[] }) {
  return (
    <Section tone="ink" labelledBy="why-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <h2 id="why-title" className="text-h2 max-w-[12ch]">What working with us is like</h2>
          <p className="mt-6 max-w-sm text-mist">Four commitments we put in every engagement letter, so you can hold us to them.</p>
        </Reveal>
        <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {principles.map((p) => (
            <div key={p.title} className="border-t border-champagne/35 pt-6">
              <dt className="font-display text-[1.7rem] leading-tight">{p.title}</dt>
              <dd className="mt-3 leading-relaxed text-mist">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
