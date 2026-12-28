import { Approach } from "@/components/sections/Approach";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { Leadership } from "@/components/sections/Leadership";
import { PageHero } from "@/components/sections/PageHero";
import { CityBand } from "@/components/sections/CityBand";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/content/images";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { approach, credentials, intro, leaders, values } from "@/content/firm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the firm",
  description: `${site.firmName} is a partner-led Chartered Accountancy practice in ${site.contact.address.locality}, ${site.contact.address.city}, working with businesses, professionals and NRIs.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A partner-led practice in the heart of Delhi"
        intro={`Since ${site.establishedYear}, we've helped founders, families and professionals keep their finances in order and their decisions well informed.`}
        crumbs={[{ label: "About", href: "/about" }]}
      />

      <Section labelledBy="mission-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 id="mission-title" className="text-h1 max-w-[14ch]">{intro.statement}</h2>
          </Reveal>
          <div className="grid content-end gap-5 text-[1.05rem] leading-relaxed text-slate lg:col-span-5 lg:col-start-8">
            {intro.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </div>
        <div className="mt-16 grid grid-cols-12 gap-4 sm:gap-6 lg:mt-24 lg:gap-8">
          <ParallaxImage image={images.teamFloor} sizes="(min-width: 1024px) 65vw, 100vw" strength={0.08} className="col-span-12 aspect-[16/9] lg:col-span-8" />
          <ParallaxImage image={images.officeHall} sizes="(min-width: 1024px) 30vw, 50vw" strength={0.2} className="col-span-6 col-start-7 -mt-20 aspect-[3/4] sm:-mt-32 lg:col-span-4 lg:col-start-9 lg:mt-24" />
        </div>
      </Section>

      <Section tone="ink" labelledBy="values-title">
        <h2 id="values-title" className="text-h2">What we hold to</h2>
        <dl className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {values.map((v) => (
            <div key={v.title} className="border-t border-champagne/35 pt-6">
              <dt className="font-display text-[2rem]">{v.title}</dt>
              <dd className="mt-3 leading-relaxed text-mist">{v.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CityBand
        image={images.towers}
        title="Steady hands for ambitious plans"
        text="Our clients are building companies, buying homes, raising capital and passing businesses to the next generation. Our job is to make each of those steps sound."
      />

      <Approach steps={approach} />

      <div id="leadership">
        <Leadership leaders={leaders} credentials={credentials} showBios showLink={false} />
      </div>

      <Section tone="stone" labelledBy="registration-title" className="py-16 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="registration-title" className="text-h3 lg:col-span-4">Registration details</h2>
          <dl className="grid gap-4 lg:col-span-8">
            <div className="flex flex-wrap justify-between gap-4 border-b border-ink/15 pb-4"><dt className="text-slate">Firm registration number</dt><dd className="tabular font-medium">{site.registration.firmRegistrationNumber}</dd></div>
            <div className="flex flex-wrap justify-between gap-4 border-b border-ink/15 pb-4"><dt className="text-slate">GSTIN</dt><dd className="tabular font-medium">{site.registration.gstin}</dd></div>
            <p className="pt-2 text-[0.9rem] text-slate">{site.registration.note}</p>
          </dl>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
