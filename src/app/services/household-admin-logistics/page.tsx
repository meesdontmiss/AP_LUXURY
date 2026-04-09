import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Household Admin & Logistics",
  description:
    "Household admin, bill support, mailbox handling, scheduling, and recurring property logistics for busy homeowners.",
};

export default function HouseholdAdminPage() {
  return (
    <>
      <PageHero
        eyebrow="Household admin & logistics"
        title="Operational support for the recurring details owners do not want to manage from a distance."
        description="AP helps keep household administration organized and moving, from scheduling and mailbox handling to records organization and recurring property logistics."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-5 md:grid-cols-2">
          {[
            "Bills and account support",
            "Mailbox and file handling",
            "Appointment scheduling",
            "Home records organization",
            "Recurring operational task management",
            "Coordination across household vendors and service dates",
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
        eyebrow="Operational clarity"
        title="Simplify the recurring household details with a tailored admin support plan."
        description="Consultations clarify what should be ongoing, what can be project-based, and how much visibility you want on the back end."
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
