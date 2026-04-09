import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About | A+P Luxury Home Concierge",
  description:
    "Meet Atala and Pablo — the founders behind A+P Luxury Home Concierge Concept in West Los Angeles.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The owners"
        title="Meet Atala + Pablo."
        description="A dedicated couple who built a trusted home management and concierge business serving West Los Angeles."
        aside={
          <div className="rounded-[2rem] border border-white/15 bg-white/8 p-8 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)]">
              Our promise
            </p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-white/60">
              <p>Your home is our only focus during every visit</p>
              <p>100% satisfaction guarantee</p>
              <p>Direct communication, always</p>
            </div>
          </div>
        }
      />

      <section className="section-gap">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <MotionReveal>
            <div className="max-w-xl">
              <span className="eyebrow">Our story</span>
              <h2 className="section-title mt-5">
                Luxury homes deserve luxury care.
              </h2>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <div className="space-y-5 text-base leading-8 text-[var(--ink-muted)]">
              <p>
                Atala and Pablo provide the finest home management and concierge
                services for those who value quality and attention to detail.
              </p>
              <p>
                From pool care and cleaning to manicuring gardens and managing
                contractors — you can be at peace wherever you are in the world.
                Your home in Los Angeles will be in good hands. Just hand over the keys.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="section-gap section-rule">
        <div className="page-shell grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Trust",
              description:
                "Our commitment to you starts with trust. We treat your home as if it were our own.",
            },
            {
              title: "Quality",
              description:
                "Personable, superior quality service — from deep cleaning to full project oversight.",
            },
            {
              title: "Reliability",
              description:
                "Monday through Saturday, 8am to 5pm. We're here when you need us and we respond within 24 hours.",
            },
          ].map((value) => (
            <MotionReveal key={value.title}>
              <div className="surface surface-hover rounded-[1.5rem] border border-white/60 p-6">
                <h3 className="text-2xl font-bold tracking-tight">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                  {value.description}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Get started"
        title="Ready for us to take care of your home?"
        description="Submit your request today or call us at (310) 963-8114."
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
