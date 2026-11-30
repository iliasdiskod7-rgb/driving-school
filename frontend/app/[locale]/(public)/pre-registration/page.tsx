// Pre-registration: 3-step wizard + "what happens next" side panel. ?category=<slug> preselects a licence.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, PhoneCall, ShieldCheck } from "lucide-react";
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
  const icons = [PhoneCall, ShieldCheck, Clock];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("preRegistration") }]} />

      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-10">
              <PreRegistrationForm categories={categories} initialSlug={category} />
            </div>
          </Reveal>

          <Reveal direction="right">
            <aside className="sticky top-28 space-y-6">
              <div className="rounded-3xl bg-brand-950 p-8 text-white">
                <h2 className="text-xl font-bold">{t("whatNextTitle")}</h2>
                <ol className="mt-6 space-y-5">
                  {whatNext.map((step, i) => {
                    const Icon = icons[i % icons.length];
                    return (
                      <li key={step} className="flex items-start gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-300">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="pt-2 text-brand-100">{step}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <a href={site.phoneHref} className="group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg">
                <span className="relative grid h-12 w-12 place-items-center">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white">
                    <PhoneCall className="h-5 w-5" aria-hidden />
                  </span>
                </span>
                <span className="text-lg font-bold text-ink">{site.phone}</span>
              </a>
            </aside>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
