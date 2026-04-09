import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Vendor Coordination & Maintenance",
  description:
    "Onsite coordination, repair scheduling, and recurring maintenance oversight for West Los Angeles homeowners.",
};

export default function VendorCoordinationPage() {
  return (
    <>
      <PageHero
        eyebrow="Maintenance & vendor coordination"
        title="One local point of contact to manage service providers without pulling owners into every detail."
        description="AP schedules vendors, meets providers onsite when needed, tracks maintenance items, and keeps household operations moving without making owners chase every appointment."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-5 md:grid-cols-2">
          {[
            "Scheduling repair vendors",
            "Meeting service providers onsite",
            "Tracking maintenance issues",
            "Dry cleaning, deliveries, and utilities coordination",
            "Garden, pool, pest, and cleaning scheduling",
            "Clear owner updates when decisions are needed",
          ].map((item, index) => (
            <MotionReveal key={item} delay={index * 0.05}>
              <div className="surface rounded-[1.5rem] border border-white/60 p-5 text-sm leading-7 text-[var(--ink-muted)]">
                {item}
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Tailored support"
        title="Request vendor coordination support matched to the property’s complexity."
        description="We’ll define what should be handled on a recurring basis, where onsite presence matters, and how communication should be structured."
        secondaryLabel="Book Consultation"
        secondaryHref="/book-consultation"
      />
    </>
  );
}
