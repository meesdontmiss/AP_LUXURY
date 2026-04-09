"use client";

import { VideoBackground } from "./VideoBackground";
import { AnimatedCounter } from "./AnimatedCounter";

export function VideoShowcase() {
  return (
    <VideoBackground
      src="https://videos.pexels.com/video-files/14408658/14408658-hd_1920_1080_30fps.mp4"
      overlay="linear-gradient(180deg, rgba(23,20,17,0.72) 0%, rgba(23,20,17,0.58) 50%, rgba(23,20,17,0.78) 100%)"
      className="border-y border-white/10"
    >
      <div className="page-shell py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow-light">By the numbers</span>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-tight tracking-tight text-white">
            Trusted across <span className="serif-accent">West LA.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-white/55">
            Bel Air to Malibu — we keep homes running so you don&#39;t have to.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatedCounter end={6} suffix="+" label="Neighborhoods served" />
          <AnimatedCounter end={100} suffix="%" label="Satisfaction guarantee" />
          <AnimatedCounter end={6} label="Days a week" />
          <AnimatedCounter end={8} suffix="–5" label="Business hours" />
        </div>

        <div className="gold-divider mx-auto mt-12 max-w-md" />

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {[
            {
              label: "Maintenance",
              detail: "Pool, garden, plumbing, pest control, deliveries — all coordinated locally.",
            },
            {
              label: "Cleaning",
              detail: "Deep cleaning, de-cluttering, closet organization. Always guest-ready.",
            },
            {
              label: "Oversight",
              detail: "Renovations, art installations, contractor management. We're on site.",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-400 hover:border-white/20 hover:bg-white/10"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-light)]">
                {item.label}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/55 transition-colors duration-300 group-hover:text-white/75">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </VideoBackground>
  );
}
