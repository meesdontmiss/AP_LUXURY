import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Out-of-Town Owners",
  description:
    "Support for out-of-town Los Angeles homeowners who need trusted local oversight, readiness, and vendor coordination.",
};

export default function OutOfTownOwnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Out-of-town owners"
        title="A better operating model for homeowners who do not live in Los Angeles full time."
        description="When the property is not your primary residence, small issues can go unseen, vendors become harder to manage, and arrival prep turns into a rushed checklist. AP provides local continuity and oversight so the home stays ready without requiring constant owner involvement."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <MotionReveal>
            <div>
              <span className="eyebrow">Common use cases</span>
              <h2 className="section-title mt-5 text-balance">
                Ideal for owners who need eyes on the property between visits.
              </h2>
            </div>
          </MotionReveal>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              "Second homes used seasonally or for frequent business travel",
              "Homes receiving deliveries, vendor visits, or access requests while owners are away",
              "Properties that need pre-arrival setup before owner return",
              "Owners who want a single trusted local point of coordination",
            ].map((item, index) => (
              <MotionReveal key={item} delay={index * 0.06}>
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
            <div className="surface surface-hover rounded-[2rem] border border-white/60 p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                What AP handles
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--ink-muted)]">
                <li>Routine property checks and visual issue reporting</li>
                <li>Pre-arrival home preparation</li>
                <li>Vendor access, scheduling, and onsite coordination</li>
                <li>Operational follow-through when details shift quickly</li>
              </ul>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <div className="space-y-6 text-base leading-8 text-[var(--ink-muted)]">
              <p>
                For out-of-town owners, the value is not just task execution. It
                is having a reliable local operator who understands the property,
                communicates clearly, and notices what needs attention before it
                becomes urgent.
              </p>
              <p>
                That can include routine readiness, ongoing vendor coordination,
                and project follow-through when the house needs more than simple
                check-ins.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Tailored support"
        title="Request a plan that fits the property, travel rhythm, and level of oversight you need."
        description="We’ll recommend the right recurring support structure and where one-time supervision or readiness services should be added."
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
