"use client";

import type { ReactNode } from "react";
import { VideoBackground } from "./VideoBackground";
import { motion, useReducedMotion } from "framer-motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  aside,
}: PageHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <VideoBackground
      src="https://videos.pexels.com/video-files/14949897/14949897-uhd_2560_1440_30fps.mp4"
      overlay="linear-gradient(180deg, rgba(23,20,17,0.78) 0%, rgba(23,20,17,0.65) 50%, rgba(23,20,17,0.82) 100%)"
      className="border-b border-white/10"
    >
      <div className="page-shell grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_0.72fr] lg:items-end">
        <motion.div
          className="max-w-4xl"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <span className="eyebrow-light">{eyebrow}</span>
          <h1 className="display-title mt-6 text-balance text-white">{title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/65">{description}</p>
        </motion.div>
        {aside ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          >
            {aside}
          </motion.div>
        ) : null}
      </div>
    </VideoBackground>
  );
}
