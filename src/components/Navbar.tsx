"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navigation } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[var(--line)] bg-[rgba(251,248,243,0.88)] shadow-[0_4px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl"
          : "border-b border-white/10 bg-[linear-gradient(180deg,rgba(14,12,10,0.46),rgba(14,12,10,0.2))] shadow-[0_8px_32px_rgba(0,0,0,0.14)] backdrop-blur-xl"
      }`}
    >
      <div className="page-shell flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold tracking-[0.22em] transition-all duration-500 ${
              scrolled
                ? "border-[var(--line)] bg-white/60 text-[var(--gold)]"
                : "border-white/24 bg-white/14 text-[var(--gold-light)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
            }`}
          >
            AP
          </div>
          <div>
            <p
              className={`font-[family-name:var(--font-editorial)] text-2xl leading-none tracking-[-0.04em] transition-colors duration-500 ${
                scrolled
                  ? "text-[var(--ink)]"
                  : "text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.22)]"
              }`}
            >
              A+P Home Concierge
            </p>
            <p
              className={`mt-1 text-[0.72rem] uppercase tracking-[0.22em] transition-colors duration-500 ${
                scrolled ? "text-[var(--ink-muted)]" : "text-white/72"
              }`}
            >
              Luxury home management
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link transition-colors duration-500 ${
                  !scrolled ? "!text-white/88 hover:!text-white" : ""
                }`}
                data-active={active}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/book-consultation"
            className={`transition-all duration-500 ${
              scrolled ? "button-primary" : "button-glass"
            }`}
          >
            Let's Connect
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle menu"
          className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 lg:hidden ${
            scrolled
              ? "border-[var(--line)] bg-white/60"
              : "border-white/24 bg-white/14"
          }`}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`block h-px w-5 transition-colors duration-500 ${
                scrolled ? "bg-[var(--ink)]" : "bg-white"
              }`}
            />
            <span
              className={`block h-px w-5 transition-colors duration-500 ${
                scrolled ? "bg-[var(--ink)]" : "bg-white"
              }`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--line)] bg-[rgba(251,248,243,0.96)] backdrop-blur-2xl lg:hidden"
          >
            <div className="page-shell flex flex-col gap-5 py-5">
              {navigation.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-base font-medium"
                    data-active={active}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/book-consultation"
                className="button-primary w-full"
                onClick={() => setOpen(false)}
              >
                Let's Connect
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
