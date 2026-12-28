import { site } from "@/config/site";

/** States plainly that the firm is fictional. Hidden when isDemo is false. */
export function DemoBanner() {
  if (!site.isDemo) return null;
  return (
    <div className="relative z-50 bg-champagne px-4 py-2 text-center text-[0.8rem] font-medium text-ink">
      Demonstration website. {site.firmName} is a fictional firm and all details are sample content.
    </div>
  );
}
