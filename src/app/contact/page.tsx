import type { Metadata } from "next";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PageHero } from "@/components/PageHero";
import { contactInfo, serviceAreas } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact | A+P Luxury Home Concierge",
  description:
    "Call (310) 963-8114 or submit your request. Serving Bel Air, Beverly Hills, Brentwood, Pacific Palisades, Santa Monica, and Malibu.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's connect."
        description="Call us or fill out the form. We respond within 24 hours."
        aside={
          <div className="rounded-[2rem] border border-white/15 bg-white/8 p-8 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)]">
              Reach us
            </p>
            <div className="mt-5 space-y-2 text-sm leading-7 text-white/60">
              <p><a href={`tel:${contactInfo.phone}`} className="hover:text-[var(--gold-light)] transition-colors">{contactInfo.phone}</a></p>
              <p><a href={`mailto:${contactInfo.email}`} className="hover:text-[var(--gold-light)] transition-colors">{contactInfo.email}</a></p>
              <p>{contactInfo.hours}</p>
            </div>
          </div>
        }
      />

      <section className="section-gap">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="space-y-5">
            <div className="surface rounded-[1.5rem] border border-white/60 p-6">
              <h2 className="text-2xl font-bold tracking-tight">
                What happens next
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--ink-muted)]">
                <li>We review your request and property needs</li>
                <li>We call you back within 24 hours</li>
                <li>We customize a package and agree on a start date</li>
              </ul>
            </div>

            <div className="surface rounded-[1.5rem] border border-white/60 p-6">
              <h2 className="text-2xl font-bold tracking-tight">
                Service area
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                {serviceAreas.join(", ")}
              </p>
            </div>
          </div>

          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
