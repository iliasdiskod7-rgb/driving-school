"use client";
// Category picker (chips with vehicle icons) + package cards for the selected category.
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { VehicleIcon } from "@/components/ui/VehicleIcon";
import { vehicleFor } from "@/lib/content/licenses";
import { cn } from "@/lib/utils/cn";
import type { CoursePackage, LicenseCategory } from "@/types";
import { PackageCard, popularIndex } from "./PackageCard";

export function PricingExplorer({
  categories,
  packages,
  initialSlug,
}: {
  categories: LicenseCategory[];
  packages: CoursePackage[];
  initialSlug: string;
}) {
  const t = useTranslations("Pricing");
  const withPackages = categories.filter((c) => packages.some((p) => p.categorySlug === c.slug));
  const [slug, setSlug] = useState(withPackages.some((c) => c.slug === initialSlug) ? initialSlug : withPackages[0]?.slug);
  const selected = packages.filter((p) => p.categorySlug === slug);
  const current = categories.find((c) => c.slug === slug);

  return (
    <>
      <p className="text-center text-sm font-semibold uppercase tracking-widest text-ink-soft">{t("chooseCategory")}</p>
      <div role="tablist" aria-label={t("chooseCategory")} className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2.5">
        {withPackages.map((c) => {
          const active = c.slug === slug;
          return (
            <button
              key={c.slug}
              role="tab"
              aria-selected={active}
              onClick={() => setSlug(c.slug)}
              className={cn(
                "group inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 font-semibold transition-all duration-300",
                active
                  ? "scale-105 border-brand-700 bg-brand-700 text-white shadow-lg shadow-brand-700/30"
                  : "border-slate-200 bg-white text-ink hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md",
              )}
            >
              <VehicleIcon kind={vehicleFor(c.code)} className={cn("h-5 w-5", active ? "text-accent-300" : "text-brand-600")} />
              {c.code}
            </button>
          );
        })}
      </div>

      {current && (
        <p key={`name-${slug}`} className="mt-6 text-center text-lg text-ink-muted animate-[fade-in_400ms_ease-out]">
          {current.name}
        </p>
      )}

      <div key={slug} className="mx-auto mt-14 flex max-w-6xl flex-wrap items-stretch justify-center gap-8 pt-4">
        {selected.map((p, i) => (
          <Reveal key={p.id} delay={i * 120} direction="scale" className="w-full sm:w-[21rem]">
            <PackageCard pkg={p} popular={i === popularIndex(selected.length)} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
