// Grid of licence categories (AM…D) linking to /licenses/[category]. Data from GET /api/license-categories.
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleIcon } from "@/components/ui/VehicleIcon";
import { vehicleFor } from "@/lib/content/licenses";
import type { LicenseCategory } from "@/types";

export function LicenseCategoriesSection({ categories }: { categories: LicenseCategory[] }) {
  const t = useTranslations("Home.categories");

  return (
    <section id="categories" className="scroll-mt-20 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.code} delay={(i % 3) * 100}>
              <Link
                href={`/licenses/${c.slug}`}
                className="group relative flex h-full items-center gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/10"
              >
                {/* oversized code watermark */}
                <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 select-none text-8xl font-black text-slate-100 transition-colors duration-300 group-hover:text-brand-50">
                  {c.code}
                </span>

                <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-all duration-300 group-hover:bg-brand-700 group-hover:text-white">
                  <VehicleIcon kind={vehicleFor(c.code)} className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} />
                </span>

                <div className="relative min-w-0 flex-1">
                  <span className="inline-block rounded-md bg-accent-400 px-2 py-0.5 text-xs font-extrabold text-ink">{c.code}</span>
                  <h3 className="mt-2 font-bold leading-snug text-ink">{c.name.replace(/\s*\([^)]*\)$/, "")}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{t("minAge", { age: c.minimumAge })}</p>
                </div>

                <ArrowRight className="relative h-5 w-5 shrink-0 -translate-x-2 text-brand-600 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <ButtonLink href="/licenses" variant="outline" size="lg">
            {t("viewAll")}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
