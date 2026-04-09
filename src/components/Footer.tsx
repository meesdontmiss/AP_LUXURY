import Link from "next/link";
import { navigation, serviceAreas, contactInfo } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)]">
      <div className="gold-divider" />
      <div className="page-shell grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sm font-semibold tracking-[0.22em] text-[var(--gold-light)]">
              AP
            </div>
            <p className="text-2xl font-bold tracking-tight text-white">
              A+P Home Concierge
            </p>
          </div>
          <p className="mt-4 text-sm leading-7 text-white/45">
            Trustworthy home management and concierge services across West Los Angeles.
          </p>
          <div className="mt-4 space-y-1 text-sm text-white/40">
            <p><a href={`tel:${contactInfo.phone}`} className="transition-colors hover:text-[var(--gold-light)]">{contactInfo.phone}</a></p>
            <p><a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-[var(--gold-light)]">{contactInfo.email}</a></p>
            <p>{contactInfo.hours}</p>
          </div>
          <Link href="/book-consultation" className="button-gold mt-6">
            Let&#39;s Connect
          </Link>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white/40">
            Navigation
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/55">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors duration-200 hover:text-[var(--gold-light)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white/40">
            Service Area
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/50">
            {serviceAreas.join(", ")}
          </p>
          <p className="mt-4 text-sm text-white/40">
            100% satisfaction guarantee — or we reimburse unused hours.
          </p>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="page-shell flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/30 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} A+P Luxury Home Concierge Concept. All rights reserved.</p>
          <p>Los Angeles, California</p>
        </div>
      </div>
    </footer>
  );
}
