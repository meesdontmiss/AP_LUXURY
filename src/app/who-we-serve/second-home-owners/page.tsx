import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Second-Home Owners",
  description:
    "Second-home support for West Los Angeles properties that need consistent readiness, oversight, and vendor coordination between stays.",
};

export default function SecondHomeOwnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Second-home owners"
        title="Keep the home maintained, prepared, and ready instead of letting every return turn into a reset."
        description="Second homes need structured oversight to stay calm between visits. AP helps owners keep the property prepared with recurring checks, arrival readiness, and local coordination for household tasks and vendors."
      />
      <CTASection
        eyebrow="Second-home support"
        title="Request a support plan matched to how often you use the property and how much local attention it needs."
        description="We’ll recommend the right rhythm for visits, arrival prep, and recurring coordination based on the home and your schedule."
        secondaryLabel="View Services"
        secondaryHref="/services"
      />
    </>
  );
}
