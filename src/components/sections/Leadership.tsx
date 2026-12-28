import { Portrait } from "@/components/art/Portrait";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SampleTag } from "@/components/ui/SampleTag";
import { Section } from "@/components/ui/Section";
import { getImage } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Credential, Leader } from "@/types";

type Props = { leaders: Leader[]; credentials?: Credential[]; showBios?: boolean; showLink?: boolean };

export function Leadership({ leaders, credentials, showBios = false, showLink = true }: Props) {
  return (
    <Section labelledBy="leadership-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <SectionHeading id="leadership-title" title="The partners" intro="Qualified Chartered Accountants who stay on your file, year after year." />
        </Reveal>
        {showLink ? <Button href="/about#leadership" variant="outline">Meet the team</Button> : null}
      </div>

      <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {leaders.map((l) => (
          <li key={l.name}>
            <Portrait name={l.name} photo={l.photo ? getImage(l.photo) : undefined} />
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-[1.6rem] leading-tight">{l.name}</h3>
                <p className="mt-1 text-slate">{l.role}, {l.credentials}</p>
              </div>
              {l.isSample ? <SampleTag className="mt-2 shrink-0 text-slate" label={l.photo ? "Sample profile" : "Sample"} /> : null}
            </div>
            <p className="mt-3 text-[0.95rem]">{l.focus}</p>
            {showBios ? <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{l.bio}</p> : null}
          </li>
        ))}
      </ul>

      {credentials ? (
        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <h3 className="text-h3 lg:col-span-4">The firm at a glance</h3>
          <dl className="grid border-t border-ink/15 sm:grid-cols-2 lg:col-span-8">
            {credentials.map((c) => (
              <div key={c.label} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-5 sm:odd:pr-8 sm:even:pl-8">
                <dt className="text-slate">{c.label}</dt>
                <dd className="tabular text-right font-medium">
                  {c.value}
                  {c.isSample ? <span className="sr-only"> (sample value)</span> : null}
                </dd>
              </div>
            ))}
            <p className="col-span-full pt-4 text-[0.85rem] text-slate">Figures shown are sample values for a fictional firm.</p>
          </dl>
        </div>
      ) : null}
    </Section>
  );
}
