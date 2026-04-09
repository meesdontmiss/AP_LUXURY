import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Project Oversight",
  description:
    "Founder-led renovation, landscaping, art installation, and contractor oversight for Los Angeles properties.",
};

export default function ProjectOversightPage() {
  return (
    <>
      <PageHero
        eyebrow="Project oversight"
        title="White-glove local supervision for renovation, installation, and vendor-heavy project work."
        description="AP provides founder-led coordination when a home project requires more than vendor introductions. The focus is on onsite follow-through, scheduling continuity, and documented progress when the owner cannot be present."
      />

      <section className="section-gap">
        <div className="page-shell grid gap-5 md:grid-cols-2">
          {[
            "Renovation oversight",
            "Contractor coordination",
            "Art installation supervision",
            "Landscaping oversight",
            "Progress documentation",
            "Communication around milestones and issues",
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
        eyebrow="Project planning"
        title="Bring structure and local accountability to the next phase of work."
        description="We’ll define the oversight scope, reporting cadence, and where founder-led supervision will have the most value."
        secondaryLabel="Contact AP"
        secondaryHref="/contact"
      />
    </>
  );
}
