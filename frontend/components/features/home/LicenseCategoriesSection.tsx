// Licences as an editorial "collection": per group a sticky photo + rows with serif codes, gold hover bar and price (API data).
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { VehicleIcon } from "@/components/ui/VehicleIcon";
import { groupFor, licenseGroups, vehicleFor } from "@/lib/content/licenses";
import { formatPrice } from "@/lib/utils/format";
import type { LicenseCategory } from "@/types";
import type { SiteImageKey } from "@/lib/content/images";
import { LuxeHeading } from "@/components/ui/LuxeHeading";

const groupImage: Record<string, SiteImageKey> = { moto: "licensesMoto", car: "licensesCar", pro: "licensesPro" };

export function LicenseCategoriesSection({ categories }: { categories: LicenseCategory[] }) {
  const t = useTranslations("Home.categories");
  const locale = useLocale();

  return (
    <section id="licences" className="scroll-mt-20 bg-white py-28 sm:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <LuxeHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} align="left" />
          <Reveal>
            <Link href="/licenses" className="group inline-flex items-center gap-3 border-b border-night/20 pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-night transition-colors hover:border-gold-500 hover:text-gold-600">
              {t("viewAll")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 space-y-24">
          {licenseGroups.map((g) => {
            const rows = categories.filter((c) => groupFor(c.code) === g);
            if (!rows.length) return null;
            return (
              <div key={g} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <Reveal direction="left" className="lg:col-span-4">
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl lg:sticky lg:top-28 lg:aspect-[4/5]">
                    <SiteImage name={groupImage[g]} sizes="(min-width: 1024px) 30vw, 100vw" className="transition-transform duration-[2s] ease-out group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
                    <div className="absolute inset-x-6 bottom-6 text-white">
                      <p className="text-xs uppercase tracking-[0.32em] text-gold-300">{String(rows.length).padStart(2, "0")}</p>
                      <p className="mt-1 font-display text-3xl">{t(`groups.${g}`)}</p>
                    </div>
                  </div>
                </Reveal>
                <div className="lg:col-span-8">
                <Reveal>
                  <div className="flex items-center gap-4 border-b border-night/80 pb-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.32em] text-night">{t(`groups.${g}`)}</h3>
                    <span className="font-display text-sm italic text-gold-600">({String(rows.length).padStart(2, "0")})</span>
                  </div>
                </Reveal>
                <ul>
                  {rows.map((c, i) => (
                    <li key={c.id}>
                      <Reveal delay={i * 80}>
                        <Link
                          href={`/licenses/${c.slug}`}
                          className="group relative grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-ivory-200 py-6 transition-colors duration-500 hover:bg-ivory sm:grid-cols-[5.5rem_1fr_8rem_3rem] sm:gap-5 sm:px-4"
                        >
                          <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 origin-bottom scale-y-0 bg-gold-400 transition-transform duration-500 group-hover:scale-y-100" />
                          <span className="font-display text-4xl font-medium text-night transition-colors duration-500 group-hover:text-gold-500 sm:text-5xl">{c.code}</span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-3 text-lg font-semibold text-night">
                              <VehicleIcon kind={vehicleFor(c.code)} className="h-5 w-5 shrink-0 text-gold-500" strokeWidth={1.5} />
                              <span className="truncate">{c.name.replace(/\s*\([^)]*\)$/, "")}</span>
                            </span>
                            <span className="mt-1 block text-xs uppercase tracking-[0.15em] text-ink-soft">{t("minAge", { age: c.minimumAge })}</span>
                          </span>
                                                    <span className="hidden text-right sm:block">
                            {c.startingPrice != null && (
                              <>
                                <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">{t("from")} </span>
                                <span className="font-display text-2xl text-night">{formatPrice(c.startingPrice, locale)}</span>
                              </>
                            )}
                          </span>
                          <span className="grid h-11 w-11 place-items-center justify-self-end rounded-full border border-night/15 text-night transition-all duration-500 group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-night">
                            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                          </span>
                        </Link>
                      </Reveal>
                    </li>
                  ))}
                </ul>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
