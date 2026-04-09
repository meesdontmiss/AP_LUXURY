"use client";

import Link from "next/link";
import { VideoBackground } from "./VideoBackground";

type CTASectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel = "Book a Consultation",
  primaryHref = "/book-consultation",
  secondaryLabel = "View Pricing",
  secondaryHref = "/pricing",
}: CTASectionProps) {
  return (
    <section className="section-gap">
      <div className="page-shell">
        <VideoBackground
          src="https://videos.pexels.com/video-files/6270075/6270075-uhd_2732_1440_25fps.mp4"
          overlay="linear-gradient(135deg, rgba(23,20,17,0.82) 0%, rgba(23,20,17,0.68) 100%)"
          className="overflow-hidden rounded-[2rem] border border-white/10"
        >
          <div className="px-6 py-12 sm:px-10 sm:py-16">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="max-w-3xl">
                <span className="eyebrow-light">{eyebrow}</span>
                <h2 className="section-title mt-5 text-balance text-white">{title}</h2>
                <p className="mt-5 text-base leading-8 text-white/65">{description}</p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link href={primaryHref} className="button-gold">
                  {primaryLabel}
                </Link>
                <Link href={secondaryHref} className="button-glass">
                  {secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </VideoBackground>
      </div>
    </section>
  );
}
