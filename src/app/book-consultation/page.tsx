import type { Metadata } from "next";
import Link from "next/link";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PageHero } from "@/components/PageHero";
import { contactInfo } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Submit Your Request | A+P Luxury Home Concierge",
  description:
    "Request a consultation. Call (310) 963-8114 or fill out the form. We respond within 24 hours.",
};

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Get started"
        title="Submit your request."
        description="Fill out the form below or call us directly. We'll get back to you within 24 hours with a custom package."
        aside={
          <div className="rounded-[2rem] border border-white/15 bg-white/8 p-8 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)]">
              Prefer to call?
            </p>
            <div className="mt-5 space-y-2 text-sm leading-7 text-white/60">
              <p><a href={`tel:${contactInfo.phone}`} className="hover:text-[var(--gold-light)] transition-colors">{contactInfo.phone}</a></p>
              <p>{contactInfo.hours}</p>
            </div>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-white/80 transition-colors duration-200 hover:text-[var(--gold-light)]">
              Go to contact page
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        }
      />

      <section className="section-gap">
        <div className="page-shell max-w-2xl">
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
