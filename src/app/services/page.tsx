import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services | A+P Luxury Home Concierge",
  description:
    "Maintenance, cleaning, project oversight, and admin services for West Los Angeles homes. We handle it all.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Everything your home needs."
        description="From maintenance and cleaning to project oversight and admin — one trusted team handling it all locally."
        aside={
          <div className="rounded-[2rem] border border-white/15 bg-white/8 p-8 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)]">
              How we work
            </p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-white/60">
              <p>Custom packages, not one-size-fits-all</p>
              <p>Atala and Pablo, hands-on always</p>
              <p>24-hour response guarantee</p>
            </div>
          </div>
        }
      />

      <section className="section-gap">
        <div className="page-shell grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.08}>
              <ServiceCard service={service} />
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="section-gap section-rule">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <MotionReveal>
            <div>
              <span className="eyebrow">Our approach</span>
              <h2 className="section-title mt-5">
                We reduce your workload, not add to it.
              </h2>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Custom packages that fit your lifestyle",
                "Direct founder communication",
                "Scheduled vendor coordination",
                "Photo reports and progress updates",
              ].map((item) => (
                <div key={item} className="surface surface-hover rounded-[1.25rem] border border-white/60 p-5 text-sm leading-6 text-[var(--ink-muted)]">
                  {item}
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Get started"
        title="Let's customize a package for your home."
        description="Call (310) 963-8114 or submit your request. We'll respond within 24 hours."
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
