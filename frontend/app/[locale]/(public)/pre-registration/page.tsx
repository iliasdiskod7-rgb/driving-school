// Pre-registration (luxe): photo hero, 3-step wizard in an ivory card, sticky "what happens next" + phone panel.
// ?category=<slug> preselects a licence.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Phone } from "lucide-react";
import { PreRegistrationForm } from "@/components/features/pre-registration/PreRegistrationForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";
import { getLicenseCategories } from "@/services/license-categories.service";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PreRegistration.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function PreRegistrationPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);
  const [t, nav, categories] = await Promise.all([getTranslations("PreRegistration"), getTranslations("Nav"), getLicenseCategories(locale)]);
  const whatNext = t.raw("whatNext") as string[];

  return (
    <>
      <PageHeader
        image="preregistrationHero"
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("preRegistration") }]}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-8">
            <div className="rounded-[2rem] border border-ivory-200 bg-ivory/40 p-6 sm:p-12">
              <PreRegistrationForm categories={categories} initialSlug={category} />
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-4">
            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[2rem] bg-night p-10 text-white">
                <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-400/15 blur-3xl" />
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">{t("whatNextEyebrow")}</p>
                <h2 className="mt-4 font-display text-3xl font-medium">{t("whatNextTitle")}</h2>
                <ol className="mt-8 space-y-6 border-t border-white/10 pt-8">
                  {whatNext.map((step, i) => (
                    <li key={step} className="flex items-baseline gap-5">
                      <span className="font-display text-2xl italic text-gold-300">{String(i + 1).padStart(2, "0")}</span>
                      <span className="leading-relaxed text-white/75">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <a href={site.phoneHref} className="group flex items-center justify-between gap-4 rounded-[2rem] border border-ivory-200 p-8 transition-all hover:border-gold-400 hover:shadow-xl hover:shadow-night/5">
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">{t("callEyebrow")}</span>
                  <span className="mt-2 block font-display text-3xl text-night">{site.phone}</span>
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-night ring-1 ring-night/15 transition-all group-hover:bg-gold-400 group-hover:ring-gold-400">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
              </a>
            </aside>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
