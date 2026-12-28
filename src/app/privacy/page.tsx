import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy notice", description: `How ${site.firmName} handles personal data shared through this website.`, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy notice" intro="Sample notice for a demonstration website. A real firm should have its own notice reviewed for the Digital Personal Data Protection Act, 2023." crumbs={[{ label: "Privacy", href: "/privacy" }]} />
      <Section>
        <div className="prose-measure grid gap-6 text-[1.05rem] leading-relaxed text-slate">
          <h2 className="text-h3 text-ink">What we collect</h2>
          <p>When you send a consultation request we receive your name, email address, phone number, the service you chose and your message.</p>
          <h2 className="text-h3 text-ink">Why we use it</h2>
          <p>Only to reply to your enquiry and, if you engage us, to deliver the service. We don&rsquo;t sell or share your details for marketing.</p>
          <h2 className="text-h3 text-ink">Sensitive documents</h2>
          <p>Please don&rsquo;t send PAN, Aadhaar, bank statements or other financial documents through the website form. We&rsquo;ll share a secure way to send them once we&rsquo;ve spoken.</p>
          <h2 className="text-h3 text-ink">Your choices</h2>
          <p>You can ask us to see, correct or delete the details you&rsquo;ve shared by writing to {site.contact.email}.</p>
        </div>
      </Section>
    </>
  );
}
