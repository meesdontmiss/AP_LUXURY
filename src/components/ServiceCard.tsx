import Link from "next/link";
import type { ServiceSummary } from "@/lib/site-data";

type ServiceCardProps = {
  service: ServiceSummary;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="surface surface-hover group flex h-full flex-col justify-between rounded-[1.75rem] border border-white/60 p-7">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--gold)]">
            {service.slug.replaceAll("-", " ")}
          </p>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--gold-soft)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--gold)] group-hover:text-white">
            <span className="text-xs text-[var(--gold)] transition-colors duration-300 group-hover:text-white">→</span>
          </div>
        </div>
        <h3 className="mt-4 text-2xl font-bold tracking-tight">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
          {service.summary}
        </p>

        <ul className="mt-6 space-y-3 text-sm text-[var(--ink-muted)]">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--gold)] transition-transform duration-300 group-hover:scale-125" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={service.href}
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] transition-all duration-300 group-hover:gap-3 group-hover:text-[var(--gold)]"
      >
        Learn more
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
