"use client";
// Licence grid with an understated group filter (gold underline on the active tab).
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
      <div role="tablist" aria-label="Filter" className="flex flex-wrap gap-x-10 gap-y-3 border-b border-ivory-200">
        {filters.map((f) => {
          const count = f === "all" ? categories.length : categories.filter((c) => groupFor(c.code) === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={cn(
                "relative -mb-px flex items-baseline gap-2 pb-4 text-sm font-semibold uppercase tracking-[0.22em] transition-colors",
                active ? "text-night" : "text-ink-soft hover:text-night",
              )}
            >
              {t(f)}
              <span className={cn("font-display text-sm normal-case italic tracking-normal", active ? "text-gold-600" : "text-ink-soft/70")}>
                ({String(count).padStart(2, "0")})
              </span>
              <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px origin-left bg-gold-500 transition-transform duration-500", active ? "scale-x-100" : "scale-x-0")} />
            </button>
          );
        })}
      </div>

      <div key={filter} className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 120}>
            <LicenseCategoryCard category={c} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
