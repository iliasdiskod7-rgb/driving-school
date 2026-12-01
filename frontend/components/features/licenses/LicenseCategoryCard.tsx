// Luxe licence card: category photo with serif code + glass price tag, then name, description and key facts.
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SiteImage } from "@/components/ui/SiteImage";
import { licenseImageKey } from "@/lib/content/images";
import { formatPrice } from "@/lib/utils/format";
import type { LicenseCategory } from "@/types";

export function LicenseCategoryCard({ category }: { category: LicenseCategory }) {
  const t = useTranslations("Licenses");
  const common = useTranslations("Common");
  const locale = useLocale();
  const name = category.name.replace(/\s*\([^)]*\)$/, "");

  return (
    <Link href={`/licenses/${category.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night">
        <SiteImage name={licenseImageKey(category.slug)} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
        <div aria-hidden className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-gold-300/60" />
        <span className="absolute bottom-4 left-6 font-display text-6xl font-medium text-white drop-shadow-lg">{category.code}</span>
        {category.startingPrice != null && (
          <span className="absolute right-4 top-4 rounded-full bg-night/60 px-4 py-1.5 text-sm text-white backdrop-blur-md ring-1 ring-white/15">
            <span className="text-xs uppercase tracking-[0.15em] text-white/60">{common("from")} </span>
            <span className="font-display text-gold-200">{formatPrice(category.startingPrice, locale)}</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <h3 className="font-display text-2xl font-medium text-night transition-colors group-hover:text-gold-600">{name}</h3>
        <p className="mt-3 line-clamp-2 flex-1 leading-relaxed text-ink-muted">{category.description}</p>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.18em] text-ink-soft">
          <span>{t("minAge", { age: category.minimumAge })}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400" aria-hidden />
          <span>{t("theoryShort", { count: category.requiredTheoryLessons })}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400" aria-hidden />
          <span>{t("practicalShort", { count: category.requiredPracticalLessons })}</span>
        </p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 border-b border-night/20 pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-night transition-colors group-hover:border-gold-500 group-hover:text-gold-600">
          {t("explore")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
