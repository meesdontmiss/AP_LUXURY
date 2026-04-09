import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { AudienceCard } from "@/components/AudienceCard";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { audienceProfiles } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Who We Serve | A+P Luxury Home Concierge",
  description:
    "Out-of-town owners, overseas homeowners, second homes, and Airbnb properties in West Los Angeles.",
};

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Who benefits"
        title="For owners who can't always be there."
        description="Out-of-town, overseas, second homes, and Airbnb rentals — we handle the details so you don't have to."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-5 md:grid-cols-2">
          {audienceProfiles.map((audience, index) => (
            <MotionReveal key={audience.slug} delay={index * 0.08}>
              <AudienceCard audience={audience} />
            </MotionReveal>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Get started"
        title="Need reliable local help?"
        description="Let's talk about your property and how we can help. Call (310) 963-8114 or submit your request."
        secondaryLabel="Submit request"
        secondaryHref="/book-consultation"
      />
    </>
  );
}
