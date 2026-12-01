// Luxe course package card: serif name + price, hairline-separated inclusions, CTA to pre-registration.
// The "popular" variant is a night card with gold accents.
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format";
import type { CoursePackage } from "@/types";

export function PackageCard({ pkg, popular = false }: { pkg: CoursePackage; popular?: boolean }) {
  const t = useTranslations("Packages");
  const locale = useLocale();
  const perks = [
    t("theory", { count: pkg.theoryLessons }),
    t("practical", { count: pkg.practicalLessons }),
    t("onlineTests"),
    t("examSupport"),
  ];

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col rounded-3xl p-10 transition-all duration-500 hover:-translate-y-1",
        popular
          ? "bg-night text-white shadow-2xl shadow-night/30 ring-1 ring-gold-400/40"
          : "border border-ivory-200 bg-white hover:border-gold-300 hover:shadow-2xl hover:shadow-night/10",
      )}
    >
      {popular && (
        <span className="absolute -top-3 left-10 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-night">
          {t("popular")}
        </span>
      )}

      <p className={cn("text-xs font-semibold uppercase tracking-[0.3em]", popular ? "text-gold-300" : "text-gold-600")}>{pkg.categoryCode}</p>
      <h3 className={cn("mt-3 font-display text-3xl font-medium", popular ? "text-white" : "text-night")}>{pkg.name}</h3>
      {pkg.description && <p className={cn("mt-3 leading-relaxed", popular ? "text-white/60" : "text-ink-muted")}>{pkg.description}</p>}

      <p className="mt-8 flex items-baseline gap-3">
        <span className={cn("font-display text-6xl font-medium tracking-tight", popular ? "text-gold-200" : "text-night")}>{formatPrice(pkg.price, locale)}</span>
        <span className={cn("text-xs uppercase tracking-[0.2em]", popular ? "text-white/50" : "text-ink-soft")}>{t("oneOff")}</span>
      </p>

      <ul className={cn("mt-8 flex-1 border-t", popular ? "border-white/10" : "border-ivory-200")}>
        {perks.map((perk) => (
          <li key={perk} className={cn("flex items-center gap-3 border-b py-3.5 text-sm", popular ? "border-white/10 text-white/80" : "border-ivory-200 text-ink-muted")}>
            <Check className={cn("h-4 w-4 shrink-0", popular ? "text-gold-300" : "text-gold-500")} aria-hidden />
            {perk}
          </li>
        ))}
      </ul>

      <ButtonLink
        href={{ pathname: "/pre-registration", query: { category: pkg.categorySlug } }}
        variant={popular ? "gold" : "night"}
        size="lg"
        shine={popular}
        className="mt-10 w-full"
      >
        {t("choose")}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
      </ButtonLink>
    </div>
  );
}

/** Highlight the middle package when a category offers 3+, else none. Presentational only. */
export function popularIndex(count: number): number {
  return count >= 3 ? 1 : -1;
}
