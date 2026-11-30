// Course package card: price, lesson counts, included perks, CTA to pre-registration for that category.
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, BookOpen, Check, Route, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format";
import type { CoursePackage } from "@/types";

export function PackageCard({ pkg, popular = false }: { pkg: CoursePackage; popular?: boolean }) {
  const t = useTranslations("Packages");
  const locale = useLocale();

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1",
        popular
          ? "bg-gradient-to-b from-brand-700 to-brand-900 text-white shadow-2xl shadow-brand-900/30 ring-1 ring-brand-600"
          : "border border-slate-200 bg-white shadow-sm hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10",
      )}
    >
      {popular && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-accent-400 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-ink shadow-lg">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          {t("popular")}
        </span>
      )}

      <div className="flex items-center justify-between">
        <h3 className={cn("text-xl font-bold", popular ? "text-white" : "text-ink")}>{pkg.name}</h3>
        <span className={cn("rounded-lg px-2.5 py-1 text-xs font-extrabold", popular ? "bg-white/15 text-white" : "bg-brand-50 text-brand-700")}>
          {pkg.categoryCode}
        </span>
      </div>
      {pkg.description && <p className={cn("mt-2 text-sm leading-relaxed", popular ? "text-brand-100" : "text-ink-muted")}>{pkg.description}</p>}

      <p className="mt-6 flex items-baseline gap-2">
        <span className={cn("text-5xl font-extrabold tracking-tight", popular ? "text-white" : "text-ink")}>{formatPrice(pkg.price, locale)}</span>
        <span className={cn("text-sm", popular ? "text-brand-200" : "text-ink-soft")}>{t("oneOff")}</span>
      </p>

      <ul className={cn("mt-8 space-y-3 text-sm", popular ? "text-brand-50" : "text-ink-muted")}>
        <li className="flex items-center gap-3">
          <BookOpen className={cn("h-5 w-5 shrink-0", popular ? "text-accent-300" : "text-brand-600")} aria-hidden />
          {t("theory", { count: pkg.theoryLessons })}
        </li>
        <li className="flex items-center gap-3">
          <Route className={cn("h-5 w-5 shrink-0", popular ? "text-accent-300" : "text-brand-600")} aria-hidden />
          {t("practical", { count: pkg.practicalLessons })}
        </li>
        {[t("onlineTests"), t("examSupport")].map((perk) => (
          <li key={perk} className="flex items-center gap-3">
            <Check className={cn("h-5 w-5 shrink-0", popular ? "text-accent-300" : "text-emerald-500")} aria-hidden />
            {perk}
          </li>
        ))}
      </ul>

      <ButtonLink
        href={{ pathname: "/pre-registration", query: { category: pkg.categorySlug } }}
        variant={popular ? "accent" : "primary"}
        size="lg"
        shine={popular}
        className="mt-8 w-full"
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
