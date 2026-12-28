import { ArchMark } from "@/components/art/ArchMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { contactLinks } from "@/lib/contact";

type Props = { title?: string; text?: string; topic?: string };

export function ConsultationCta({
  title = "Talk to a Chartered Accountant this week",
  text = "Tell us what you need. A partner will call you back within one working day to understand your situation and suggest next steps.",
  topic,
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-midnight py-24 text-ivory lg:py-32">
      <ArchMark className="pointer-events-none absolute -bottom-24 right-[-6rem] -z-10 h-[34rem] w-[28rem] text-champagne/15 lg:right-[6%]" strokeWidth={0.4} />
      <Container>
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-h1">{title}</h2>
          <p className="mt-6 max-w-[52ch] text-lead text-mist">{text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={topic ? `/contact?service=${topic}#consultation` : "/contact#consultation"} size="lg">
              Book a consultation
            </Button>
            {site.features.showWhatsApp ? (
              <Button href={contactLinks.whatsapp} variant="outline-light" size="lg">
                Message on WhatsApp
              </Button>
            ) : null}
            <a href={contactLinks.tel} className="tabular px-2 py-3 text-ivory/80 underline decoration-champagne/60 underline-offset-[6px] hover:text-ivory">
              or call {site.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
