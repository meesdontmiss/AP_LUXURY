import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Airbnb Turnover Support",
  description:
    "Guest-ready turnover coordination, replenishment, and issue escalation for luxury Airbnb and furnished rental owners in Los Angeles.",
};

export default function AirbnbTurnoverSupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Airbnb & guest turnover support"
        title="Guest-ready coordination for owners who want hospitality standards without handling every turnover detail."
        description="AP supports furnished rentals and high-end Airbnb properties through cleaning coordination, turnover readiness, supply replenishment, and issue escalation when guest-facing details need to stay sharp."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-5 md:grid-cols-2">
          {[
            "Cleaning coordination",
            "Turnover readiness checks",
            "Supply replenishment",
            "Issue escalation",
            "Guest-prep logistics",
            "Operational follow-through between stays",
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
        eyebrow="Guest-ready operations"
        title="Request turnover support built around your property standards and booking rhythm."
        description="We’ll define the handoff flow, what should be replenished or checked between stays, and where escalation support is needed."
        secondaryLabel="Book Consultation"
        secondaryHref="/book-consultation"
      />
    </>
  );
}
