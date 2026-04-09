"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { VideoBackground } from "./VideoBackground";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <VideoBackground
      src="https://videos.pexels.com/video-files/7578546/7578546-uhd_2560_1440_30fps.mp4"
      overlay="linear-gradient(180deg, rgba(23,20,17,0.62) 0%, rgba(23,20,17,0.38) 40%, rgba(23,20,17,0.72) 100%)"
      className="min-h-screen border-b border-white/10"
    >
      <div className="absolute inset-0 hero-grid opacity-30" />

      <div className="page-shell relative flex min-h-[calc(100svh-5rem)] flex-col justify-center gap-10 py-16 lg:flex-row lg:items-center lg:gap-12 lg:py-28">
        <motion.div
          className="max-w-2xl flex-1"
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <span className="eyebrow-light">Home management &amp; concierge</span>
          <h1 className="editorial-title mt-5 text-white">
            Your home, <span className="serif-accent">our&nbsp;hands.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            We give you back your precious time. Trustworthy, hands-on home
            management across Bel Air, Beverly Hills, Malibu, and the Westside.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link href="/book-consultation" className="button-gold">
              Let&#39;s Connect
            </Link>
            <Link href="/services" className="button-glass">
              Our Services
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-sm max-sm:grid-cols-1 max-sm:gap-3">
            <div>
              <p className="font-bold text-white">Founder-led</p>
              <p className="mt-1 leading-6 text-white/55">Atala + Pablo, personally.</p>
            </div>
            <div>
              <p className="font-bold text-white">Ready on arrival</p>
              <p className="mt-1 leading-6 text-white/55">Cleaned, stocked, perfect.</p>
            </div>
            <div>
              <p className="font-bold text-white">One point of contact</p>
              <p className="mt-1 leading-6 text-white/55">Vendors, bills, maintenance.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hero-card relative hidden overflow-hidden rounded-[2rem] border border-white/15 p-6 sm:p-8 lg:block lg:max-w-md"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(169,134,86,0.22),transparent_40%)]" />
          <div className="relative">
            <div className="grid gap-3 grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                  Property visits
                </p>
                <p className="mt-6 text-3xl font-bold tracking-tight text-white">
                  Weekly
                </p>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  Documented checks with photo reports.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                  Arrival prep
                </p>
                <p className="mt-6 text-3xl font-bold tracking-tight text-white">
                  On Call
                </p>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  Home ready before you land.
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-[1.5rem] border border-white/10 bg-black/40 px-5 py-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                Service area
              </p>
              <p className="mt-3 text-2xl font-bold tracking-tight text-white">West Los Angeles</p>
              <div className="mt-4 space-y-2 text-sm text-white/60">
                <div className="flex justify-between border-b border-white/8 pb-2">
                  <span>Maintenance</span>
                  <span className="text-[var(--gold)]">Handled</span>
                </div>
                <div className="flex justify-between border-b border-white/8 pb-2">
                  <span>Project oversight</span>
                  <span className="text-[var(--gold)]">Documented</span>
                </div>
                <div className="flex justify-between">
                  <span>Communication</span>
                  <span className="text-[var(--gold)]">Responsive</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </VideoBackground>
  );
}
