import { Colonnade } from "@/components/art/Colonnade";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { HeroHeadline } from "./HeroHeadline";

type Props = {
  lines: string[];
  supporting: string;
};

export function Hero({ lines, supporting }: Props) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-ivory">
      {/* Soft vignette so the type always sits on calm ground */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_35%,color-mix(in_oklab,var(--color-midnight)_90%,transparent),transparent_70%)]" />

      <Colonnade className="pointer-events-none absolute -bottom-8 right-[-30%] -z-10 h-[78%] w-[150%] opacity-50 sm:right-[-12%] sm:w-[105%] lg:right-[-3%] lg:h-[96%] lg:w-[50%] lg:opacity-100 xl:w-[52%]" />

      <Container className="flex min-h-[calc(100svh-var(--header-h)-2.25rem)] flex-col justify-between pb-10 pt-16 sm:pt-24 lg:pb-14 lg:pt-28">
        <div className="max-w-[40rem] lg:max-w-[min(54%,46rem)]">
          <HeroHeadline id="hero-title" lines={lines}>
            <p className="mt-8 max-w-[44ch] text-lead text-mist">{supporting}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/contact#consultation" size="lg">Book a consultation</Button>
              <Button href="/services" variant="outline-light" size="lg">Explore our services</Button>
            </div>
          </HeroHeadline>
        </div>

        <div className="mt-16 max-w-md border-t border-champagne/30 pt-5 text-[0.9rem] text-mist">
          In practice since {site.establishedYear} at {site.contact.address.locality}, {site.contact.address.city}.
          Serving clients across {site.seo.areaServed.slice(1).join(", ")} and abroad.
        </div>
      </Container>
    </section>
  );
}
