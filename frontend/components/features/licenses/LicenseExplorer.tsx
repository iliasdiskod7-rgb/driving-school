"use client";
// Licence grid with animated group filter (All / Motorcycles / Car / Professional).
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { groupFor, licenseGroups, type LicenseGroup } from "@/lib/content/licenses";
import { cn } from "@/lib/utils/cn";
import type { LicenseCategory } from "@/types";
import { LicenseCategoryCard } from "./LicenseCategoryCard";

type Filter = "all" | LicenseGroup;

export function LicenseExplorer({ categories }: { categories: LicenseCategory[] }) {
  const t = useTranslations("Licenses.filters");
  const [filter, setFilter] = useState<Filter>("all");
  const filters: Filter[] = ["all", ...licenseGroups];
  const visible = categories.filter((c) => filter === "all" || groupFor(c.code) === filter);

  return (
    <>
      <div role="tablist" aria-label="Filter" className="inline-flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5">
        {filters.map((f) => {
          const count = f === "all" ? categories.length : categories.filter((c) => groupFor(c.code) === f).length;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300",
                filter === f ? "bg-white text-brand-700 shadow-md" : "text-ink-muted hover:text-ink",
              )}
            >
              {t(f)}
              <span className={cn("rounded-full px-2 py-0.5 text-xs", filter === f ? "bg-brand-100 text-brand-700" : "bg-slate-200 text-ink-soft")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* key forces a fresh reveal animation whenever the filter changes */}
      <div key={filter} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c, i) => (
          <Reveal key={c.id} delay={i * 70} direction="scale">
            <LicenseCategoryCard category={c} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
