// Detailed licence category card used on /licenses: icon, code, description, facts and starting price.
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, BookOpen, Cake, Route } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { VehicleIcon } from "@/components/ui/VehicleIcon";
import { vehicleFor } from "@/lib/content/licenses";
import { formatPrice } from "@/lib/utils/format";
import type { LicenseCategory } from "@/types";

export function LicenseCategoryCard({ category }: { category: LicenseCategory }) {
  const t = useTranslations("Licenses");
  const common = useTranslations("Common");
  const locale = useLocale();

  return (
    <Link
      href={`/licenses/${category.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10"
    >
      <span aria-hidden className="pointer-events-none absolute -right-3 -top-8 select-none text-[7.5rem] font-black leading-none text-slate-100 transition-colors duration-300 group-hover:text-brand-50">
        {category.code}
      </span>

      <div className="relative flex items-start justify-between">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 transition-all duration-300 group-hover:from-brand-600 group-hover:to-brand-800 group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-700/30">
          <VehicleIcon kind={vehicleFor(category.code)} className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} />
        </span>
        <span className="rounded-lg bg-accent-400 px-2.5 py-1 text-sm font-extrabold text-ink">{category.code}</span>
      </div>

      <h3 className="relative mt-6 text-xl font-bold text-ink">{category.name}</h3>
      <p className="relative mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">{category.description}</p>

      <ul className="relative mt-5 flex flex-wrap gap-2 text-xs font-medium text-ink-muted">
        <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
          <Cake className="h-3.5 w-3.5 text-brand-600" aria-hidden />
          {t("minAge", { age: category.minimumAge })}
        </li>
        <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
          <BookOpen className="h-3.5 w-3.5 text-brand-600" aria-hidden />
          {t("theory", { count: category.requiredTheoryLessons })}
        </li>
        <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
          <Route className="h-3.5 w-3.5 text-brand-600" aria-hidden />
          {t("practical", { count: category.requiredPracticalLessons })}
        </li>
      </ul>

      <div className="relative mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
        {category.startingPrice != null ? (
          <p className="text-sm text-ink-soft">
            {common("from")} <span className="text-xl font-extrabold text-ink">{formatPrice(category.startingPrice, locale)}</span>
          </p>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          {t("details")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
