import type { Metadata } from "next";
import Link from "next/link";
import { AudienceCard } from "@/components/AudienceCard";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { MotionReveal } from "@/components/MotionReveal";
import { SectionIntro } from "@/components/SectionIntro";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustBar } from "@/components/TrustBar";
import { VideoShowcase } from "@/components/VideoShowcase";
import {
  audienceProfiles,
  processSteps,
  services,
  standards,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "AP Luxury Home Concierge | Home Management in Los Angeles",
  description:
    "Trustworthy home management and concierge services for property owners in Bel Air, Beverly Hills, Brentwood, Pacific Palisades, Santa Monica, and Malibu.",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Organization"],
  name: "AP Luxury Home Concierge Concept",
  areaServed: [
    "Bel Air",
    "Beverly Hills",
    "Brentwood",
    "Pacific Palisades",
    "Santa Monica",
    "Malibu",
  ],
  description:
    "Trustworthy, client-centered home management and concierge services in West Los Angeles.",
  url: "https://www.ap-homeconcierge.com",
  telephone: "(310) 963-8114",
  email: "info@ap-homeconcierge.com",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero />
      <TrustBar />

      {/* ── Services ── */}
      <section className="section-gap">
        <div className="page-shell">
          <MotionReveal>
            <SectionIntro
              eyebrow="What we do"
              title="Everything your home needs, handled locally."
              description="From maintenance and cleaning to project oversight and admin — one team, one call."
            />
          </MotionReveal>

          <div className="mt-12 grid gap-6 sm:gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <MotionReveal key={service.slug} delay={index * 0.08}>
                <ServiceCard service={service} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Video Showcase + Stats ── */}
      <VideoShowcase />

      {/* ── Who We Serve ── */}
      <section className="section-gap">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <MotionReveal>
            <SectionIntro
              eyebrow="Who benefits"
              title="Built for owners who can't always be there."
              description="Whether you live out of state, overseas, or just need reliable local help — we've got you."
            />
          </MotionReveal>
          <div className="grid gap-5 md:grid-cols-2">
            {audienceProfiles.map((audience, index) => (
              <MotionReveal key={audience.slug} delay={0.1 + index * 0.08}>
                <AudienceCard audience={audience} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section-gap section-rule">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.86fr_1.14fr]">
          <MotionReveal>
            <div className="max-w-xl">
              <span className="eyebrow">How it works</span>
              <h2 className="section-title mt-5">
                Easy as 1. 2. 3.
              </h2>
              <p className="lede mt-4">
                Submit your request, choose a package, pick your start date. That&#39;s it.
              </p>
            </div>
          </MotionReveal>

          <div className="space-y-5">
            {processSteps.map((step, index) => (
              <MotionReveal key={step.step} delay={index * 0.08}>
                <div className="surface surface-hover grid gap-4 rounded-[1.5rem] border border-white/50 p-5 sm:grid-cols-[80px_1fr] sm:items-start">
                  <div>
                    <p className="shimmer-gold text-4xl font-bold tracking-tight">
                      {step.step}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founders ── */}
      <section className="section-gap">
        <div className="page-shell grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-end">
          <MotionReveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Meet the founders</span>
              <h2 className="section-title mt-5">
                Atala + Pablo
              </h2>
              <p className="lede mt-4">
                A dedicated, hard-working couple who built a trusted home
                management business in Los Angeles. Luxury homes deserve luxury
                care — and they deliver it personally.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Trustworthy",
                  "Hands-on",
                  "Detail-oriented",
                  "Responsive",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--gold-soft)] bg-[var(--gold-soft)] px-4 py-2 text-sm font-medium text-[var(--gold)] transition-all duration-300 hover:border-[var(--gold)] hover:bg-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <div className="surface surface-hover rounded-[2rem] border border-white/50 p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                Our commitment
              </p>
              <div className="mt-5 space-y-4">
                {standards.map((item) => (
                  <div
                    key={item}
                    className="group flex items-center justify-between border-b border-[var(--line)] pb-3 text-sm text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <span>{item}</span>
                    <span className="font-semibold text-[var(--gold)]">✓</span>
                  </div>
                ))}
              </div>
              <Link
                href="/pricing"
                className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold transition-all duration-300 hover:text-[var(--gold)]"
              >
                View pricing
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="Get started"
        title="Ready for us to take care of your home as if it's our own?"
        description="Submit your request today. We'll customize a package that fits your needs and lifestyle."
        secondaryLabel="Our services"
        secondaryHref="/services"
      />
    </>
  );
}
