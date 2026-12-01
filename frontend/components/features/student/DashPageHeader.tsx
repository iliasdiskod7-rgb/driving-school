// Page title block inside the student area: gold eyebrow, serif title, subtitle and optional actions.
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function DashPageHeader({ eyebrow, title, subtitle, actions }: { eyebrow: string; title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <Reveal className="flex flex-col justify-between gap-6 border-b border-ivory-200 pb-10 sm:flex-row sm:items-end">
      <div>
        <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">
          <span className="h-px w-10 bg-gold-500/60" />
          {eyebrow}
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-tight text-night sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-ink-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
    </Reveal>
  );
}
