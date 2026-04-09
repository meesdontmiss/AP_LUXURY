import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Airbnb Owners",
  description:
    "Luxury Airbnb and furnished rental support for owners who need guest-ready turnover coordination and fast issue handling in Los Angeles.",
};

export default function AirbnbOwnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Airbnb owners"
        title="Operational support for high-end guest properties that need consistent standards between bookings."
        description="AP helps luxury Airbnb and furnished rental owners coordinate turnovers, replenishment, and issue escalation so the property stays guest-ready without requiring hands-on owner management."
      />
      <CTASection
        eyebrow="Turnover support"
        title="If the property needs a more reliable guest-prep workflow, start with a consultation."
        description="We’ll define the level of turnover readiness, communication, and issue support that fits the property and booking pattern."
        secondaryLabel="Explore turnover support"
        secondaryHref="/services/airbnb-turnover-support"
      />
    </>
  );
}
