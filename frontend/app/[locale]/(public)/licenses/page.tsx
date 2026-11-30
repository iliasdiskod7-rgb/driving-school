// Licence categories list (data from GET /api/license-categories) with group filter and help CTA.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MessagesSquare } from "lucide-react";
import { LicenseExplorer } from "@/components/features/licenses/LicenseExplorer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getLicenseCategories } from "@/services/license-categories.service";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Licenses.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function LicensesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, categories] = await Promise.all([getTranslations("Licenses"), getTranslations("Nav"), getLicenseCategories(locale)]);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("licenses") }]} />

      <section className="pb-24">
        <Container>
          <LicenseExplorer categories={categories} />

          <Reveal className="mt-20">
            <div className="flex flex-col items-center gap-6 rounded-3xl border border-brand-100 bg-gradient-to-r from-brand-50 to-white p-8 text-center sm:flex-row sm:text-left">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-brand-700/30">
                <MessagesSquare className="h-7 w-7" aria-hidden />
              </span>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-ink">{t("helpTitle")}</h2>
                <p className="mt-1 text-ink-muted">{t("helpText")}</p>
              </div>
              <ButtonLink href="/contact" size="lg">
                {t("helpButton")}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
