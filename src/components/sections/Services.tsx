import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceCategories } from "@/content/services";
import { getServices } from "@/features/services/queries";
import { ServiceIndex } from "./ServiceIndex";

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" tone="ivory" className="pt-0 sm:pt-0 lg:pt-8">
      <Reveal>
        <SectionHeading
          id="services-title"
          title="Twelve services, one point of contact"
          intro="From a single tax return to a group audit, every engagement is led by a partner who knows your history."
        />
      </Reveal>
      <div className="mt-12">
        <ServiceIndex services={getServices()} categories={serviceCategories} />
      </div>
    </Section>
  );
}
