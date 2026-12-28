import { services } from "@/content/services";
import type { Service, ServiceCategory } from "@/types";

/** Read access to the service catalogue. Swap the source (CMS, DB) here only. */
export function getServices(): Service[] {
  return services;
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesBySlugs(slugs: string[]): Service[] {
  return slugs.map(getService).filter((s): s is Service => Boolean(s));
}

export function groupServicesByCategory(): Record<ServiceCategory, Service[]> {
  return services.reduce(
    (acc, s) => {
      acc[s.category].push(s);
      return acc;
    },
    { Tax: [], Assurance: [], Corporate: [], Advisory: [] } as Record<ServiceCategory, Service[]>,
  );
}
