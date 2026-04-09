import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { pricingTiers, contactInfo } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Pricing | A+P Luxury Home Concierge",
  description:
    "Custom packages tailored to your home and lifestyle. Call (310) 963-8114 for a personalized quote.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Custom packages. Transparent terms."
        description="Every home is different. We tailor packages to your needs, then quote a firm price with a 30-day guarantee."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-5 lg:grid-cols-3">
          {pricingTiers.map((tier, index) => {
            const featured = index === 1;
            return (
              <MotionReveal key={tier.name} delay={index * 0.08}>
                <article
                  className={`flex h-full flex-col rounded-[1.5rem] border p-6 transition-all duration-400 ${
                    featured
                      ? "border-[var(--gold)]/30 bg-[var(--ink)] text-white shadow-[0_32px_80px_rgba(0,0,0,0.25)]"
                      : "surface surface-hover border-white/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className={`text-xs font-bold uppercase tracking-[0.2em] ${
                      featured ? "text-[var(--gold-light)]" : "text-[var(--gold)]"
                    }`}>
                      {featured ? "Most popular" : "Package"}
                    </p>
                    {featured && (
                      <span className="rounded-full bg-[var(--gold)]/20 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[var(--gold-light)]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <h2 className={`mt-4 text-3xl font-bold tracking-tight ${
                    featured ? "text-white" : ""
                  }`}>
                    {tier.name}
                  </h2>
                  <p className={`mt-3 text-sm leading-6 ${
                    featured ? "text-white/60" : "text-[var(--ink-muted)]"
                  }`}>
                    {tier.summary}
                  </p>
                  <ul className={`mt-5 space-y-2 text-sm ${
                    featured ? "text-white/60" : "text-[var(--ink-muted)]"
                  }`}>
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className={`mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                          featured ? "bg-[var(--gold-light)]" : "bg-[var(--gold)]"
                        }`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <p className={`text-sm font-bold ${
                      featured ? "text-[var(--gold-light)]" : "text-[var(--ink)]"
                    }`}>
                      Custom quote after consultation
                    </p>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      <section className="section-gap section-rule">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <MotionReveal>
            <div>
              <span className="eyebrow">One-time services</span>
              <h2 className="section-title mt-4">
                Need help just once? No problem.
              </h2>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Move-in / move-out prep",
                "Pre-arrival home setup",
                "Project day supervision",
                "Urgent issue handling",
              ].map((item) => (
                <div key={item} className="surface surface-hover rounded-[1.25rem] border border-white/60 p-5 text-sm leading-6 text-[var(--ink-muted)]">
                  {item}
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="section-gap section-rule">
        <div className="surface rounded-[2rem] border border-white/60 p-8">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            The finer details
          </h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              `After-hours rush fee: $30`,
              `Cancellation fee: $20`,
              `First 75 miles: FREE`,
              `Additional mileage: $0.55/mile`,
              `Quotes valid: 30 days`,
              `100% satisfaction guarantee`,
            ].map((policy) => (
              <div key={policy} className="flex items-center gap-3 text-sm text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                {policy}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[var(--ink-muted)]">
            Call {contactInfo.phone} with questions. We&apos;re here Monday–Saturday, 8am–5pm PST.
          </p>
        </div>
      </section>

      <CTASection
        eyebrow="Get started"
        title="Let's customize a package that fits."
        description={`Call ${contactInfo.phone} or submit your request. We respond within 24 hours.`}
        primaryLabel="Submit Your Request"
        primaryHref="/book-consultation"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
