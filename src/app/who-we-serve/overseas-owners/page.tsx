import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Overseas Owners",
  description:
    "Los Angeles property support for overseas homeowners who need dependable local execution and clear communication across time zones.",
};

export default function OverseasOwnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Overseas owners"
        title="Local execution for Los Angeles homes when the owner is managing life from another country."
        description="AP helps overseas homeowners stay informed without being burdened by day-to-day coordination. The service model is built for clarity across time zones, reliable local follow-through, and calm issue handling when the owner is not close by."
      />
      <CTASection
        eyebrow="Local continuity"
        title="If time zones are slowing down decisions, AP can become the trusted local point of contact."
        description="We’ll map the right readiness, vendor, and project oversight structure for the home and your communication needs."
        secondaryLabel="Contact AP"
        secondaryHref="/contact"
      />
    </>
  );
}
