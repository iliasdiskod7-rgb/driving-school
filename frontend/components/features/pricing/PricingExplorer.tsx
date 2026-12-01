"use client";
// Luxe pricing explorer: serif category codes with gold underline, a cinematic banner for the selected
// category (photo slot + name + link), then that category's package cards.
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { Link } from "@/i18n/navigation";
import { licenseImageKey } from "@/lib/content/images";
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
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">{t("chooseCategory")}</p>
      <div role="tablist" aria-label={t("chooseCategory")} className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-b border-ivory-200">
        {withPackages.map((c) => {
          const active = c.slug === slug;
          return (
            <button
              key={c.slug}
              role="tab"
              aria-selected={active}
              onClick={() => setSlug(c.slug)}
              className={cn("relative -mb-px pb-4 font-display text-3xl font-medium transition-colors sm:text-4xl", active ? "text-night" : "text-ink-soft/60 hover:text-night")}
            >
              {c.code}
              <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px origin-left bg-gold-500 transition-transform duration-500", active ? "scale-x-100" : "scale-x-0")} />
            </button>
          );
        })}
      </div>

      {current && (
        <div key={`banner-${slug}`} className="mt-12 animate-[fade-in_600ms_ease-out]">
          <Link href={`/licenses/${current.slug}`} className="group relative block aspect-[16/9] overflow-hidden rounded-3xl bg-night sm:aspect-[21/7]">
            <SiteImage name={licenseImageKey(current.slug)} sizes="(min-width: 1280px) 1200px, 100vw" className="transition-transform duration-[2s] ease-out group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white sm:justify-center sm:p-14">
              <span className="font-display text-6xl font-medium text-gold-200 sm:text-7xl">{current.code}</span>
              <span className="mt-2 max-w-md font-display text-2xl sm:text-3xl">{current.name.replace(/\s*\([^)]*\)$/, "")}</span>
              <span className="mt-6 inline-flex w-fit items-center gap-2 border-b border-white/30 pb-1 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 transition-colors group-hover:border-gold-300 group-hover:text-gold-300">
                {t("categoryDetails")}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      )}

      <div key={slug} className="mx-auto mt-16 flex max-w-6xl flex-wrap items-stretch justify-center gap-8 pt-4">
        {selected.map((p, i) => (
          <Reveal key={p.id} delay={i * 140} className="w-full sm:w-[22rem]">
            <PackageCard pkg={p} popular={i === popularIndex(selected.length)} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
