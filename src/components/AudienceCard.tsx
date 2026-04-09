import Link from "next/link";
import type { AudienceSummary } from "@/lib/site-data";

type AudienceCardProps = {
  audience: AudienceSummary;
};

export function AudienceCard({ audience }: AudienceCardProps) {
  return (
    <article className="surface surface-hover group rounded-[1.75rem] border border-white/60 p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
        {audience.title}
      </p>
      <p className="mt-4 text-xl font-bold tracking-tight">
        {audience.summary}
      </p>
      <div className="gold-divider my-4" />
      <p className="text-sm leading-6 text-[var(--ink-muted)]">
        {audience.tension}
      </p>
      <Link
        href={audience.href}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3 group-hover:text-[var(--gold)]"
      >
        Learn more
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
