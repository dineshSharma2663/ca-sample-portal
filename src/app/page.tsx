import { Approach } from "@/components/sections/Approach";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { Hero } from "@/components/sections/Hero";
import { CityBand } from "@/components/sections/CityBand";
import { IndustryShowcase } from "@/components/sections/IndustryShowcase";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { Intro } from "@/components/sections/Intro";
import { Leadership } from "@/components/sections/Leadership";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";
import { site } from "@/config/site";
import { approach, credentials, industries, intro, leaders, principles, testimonials } from "@/content/firm";
import { homeHero } from "@/content/home";
import { images } from "@/content/images";
import { getServicesBySlugs } from "@/features/services/queries";
import { getArticles } from "@/features/insights/queries";

export default function HomePage() {
  return (
    <>
      <Hero lines={homeHero.lines} supporting={homeHero.supporting} />
      <Intro statement={intro.statement} body={intro.body} />
      <CityBand
        image={images.delhi}
        title={`Rooted in New Delhi since ${site.establishedYear}`}
        text="From Connaught Place we work with founders, family businesses and professionals across the NCR, and with Indians living abroad who still keep their finances close to home."
      />
      <Services />
      <WhyUs principles={principles} />
      <IndustryShowcase
        items={industries.map((ind) => ({
          ...ind,
          services: getServicesBySlugs(ind.relatedServices.slice(0, 3)).map(({ slug, title }) => ({ slug, title })),
        }))}
      />
      <Approach steps={approach} />
      <Leadership leaders={leaders} credentials={credentials} />
      {site.features.showTestimonials ? <Testimonials items={testimonials} /> : null}
      <InsightsPreview articles={getArticles()} />
      <ConsultationCta />
    </>
  );
}
