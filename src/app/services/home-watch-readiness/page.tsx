import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Home Watch & Readiness",
  description:
    "Routine property checks, arrival prep, access coordination, and issue visibility for Los Angeles homes that need to stay ready.",
};

export default function HomeWatchReadinessPage() {
  return (
    <>
      <PageHero
        eyebrow="Home watch & readiness"
        title="Trusted local oversight to keep the home prepared between visits and ready before arrival."
        description="For absentee owners, second homes, and overseas clients, AP provides structured property checks, pre-arrival preparation, delivery handling, and visual issue reporting so the home remains calm, maintained, and ready when you need it."
        aside={
          <div className="rounded-[2rem] border border-white/15 bg-white/8 p-8 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)]">
              Best for
            </p>
            <p className="mt-5 text-sm leading-7 text-white/60">
              Out-of-town owners, overseas homeowners, second homes, and
              high-value properties that should never feel neglected between
              stays.
            </p>
          </div>
        }
      />

      <section className="section-gap">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <MotionReveal>
            <div>
              <span className="eyebrow">What’s included</span>
              <h2 className="section-title mt-5 text-balance">
                A readiness-focused scope designed around visibility,
                coordination, and peace of mind.
              </h2>
            </div>
          </MotionReveal>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              "Routine property checks",
              "Pre-arrival home preparation",
              "Delivery acceptance",
              "Utility and vendor access coordination",
              "Visual issue reporting",
              "Customized visit cadence by property need",
            ].map((item, index) => (
              <MotionReveal key={item} delay={index * 0.05}>
                <div className="surface rounded-[1.5rem] border border-white/60 p-5 text-sm leading-7 text-[var(--ink-muted)]">
                  {item}
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap section-rule">
        <div className="page-shell grid gap-10 lg:grid-cols-2">
          <MotionReveal>
            <div className="space-y-6">
              <div>
                <span className="eyebrow">Common use cases</span>
                <h2 className="section-title mt-5 text-balance">
                  When the home should feel consistently cared for even when no
                  one is living there day to day.
                </h2>
              </div>
              <ul className="space-y-3 text-sm leading-7 text-[var(--ink-muted)]">
                <li>Owners returning from travel who want the house opened and prepared</li>
                <li>Second homes needing regular checks and delivery management</li>
                <li>Overseas owners who want local visibility without constant monitoring</li>
                <li>Homes with recurring vendor access or seasonal preparation needs</li>
              </ul>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <div className="surface rounded-[2rem] border border-white/60 p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                How AP handles it
              </p>
              <div className="mt-5 space-y-5 text-sm leading-7 text-[var(--ink-muted)]">
                <p>
                  The service is not framed as a generic check-in list. It is
                  positioned as a trust and readiness layer for owners who need
                  capable local oversight.
                </p>
                <p>
                  Visits are documented, coordination is handled directly, and
                  communication is kept clear so owners stay informed without
                  being pulled into unnecessary back-and-forth.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Request a tailored plan"
        title="If the property needs reliable local readiness, start with a consultation."
        description="We’ll recommend the right visit cadence, pre-arrival support, and coordination scope based on the home and how often you use it."
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
