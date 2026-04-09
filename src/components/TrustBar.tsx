"use client";

import { motion } from "framer-motion";
import { trustBarItems } from "@/lib/site-data";

export function TrustBar() {
  return (
    <section className="overflow-hidden border-b border-[var(--line)] bg-[rgba(255,255,255,0.42)] backdrop-blur-sm">
      <div className="page-shell flex items-center gap-8 py-5 md:justify-between">
        {trustBarItems.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-[var(--ink-muted)]"
          >
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--gold)]" />
            <span className="whitespace-nowrap">{item}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
