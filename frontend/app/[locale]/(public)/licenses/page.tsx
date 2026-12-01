// Licences list (luxe): photo hero, filterable photo cards (GET /api/license-categories), guidance band, closing CTA.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Phone } from "lucide-react";
import { LicenseExplorer } from "@/components/features/licenses/LicenseExplorer";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";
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
  const [t, nav, cta, categories] = await Promise.all([
    getTranslations("Licenses"),
    getTranslations("Nav"),
    getTranslations("Home.cta"),
    getLicenseCategories(locale),
  ]);

  return (
    <>
      <PageHeader
        image="licensesHero"
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("licenses") }]}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <LicenseExplorer categories={categories} />
        </Container>
      </section>

      <section className="bg-ivory py-24 sm:py-28">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">
                  <span className="h-px w-10 bg-gold-500/60" />
                  {t("helpEyebrow")}
                </p>
                <h2 className="mt-6 font-display text-4xl font-medium leading-tight text-night sm:text-5xl">{t("helpTitle")}</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{t("helpText")}</p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
                <ButtonLink href="/contact" variant="night" size="lg">
                  {t("helpButton")}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
                </ButtonLink>
                <a href={site.phoneHref} className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-night/20 px-7 font-semibold text-night transition-colors hover:border-gold-500 hover:text-gold-600">
                  <Phone className="h-4 w-4" aria-hidden />
                  {site.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand title={cta("title")} text={cta("text")} button={cta("button")} className="bg-ivory pb-28 sm:pb-36" />
    </>
  );
}
