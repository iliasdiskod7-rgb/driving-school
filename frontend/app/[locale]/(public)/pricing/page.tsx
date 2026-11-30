// Pricing: category picker + package cards (GET /api/course-packages), what's included, payment options.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BadgeCheck, CheckCircle2, CreditCard, Info, Wallet } from "lucide-react";
import { PricingExplorer } from "@/components/features/pricing/PricingExplorer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { getCoursePackages } from "@/services/course-packages.service";
import { getLicenseCategories } from "@/services/license-categories.service";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pricing.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function PricingPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);
  const [t, nav, categories, packages] = await Promise.all([
    getTranslations("Pricing"),
    getTranslations("Nav"),
    getLicenseCategories(locale),
    getCoursePackages(locale),
  ]);
  const included = t.raw("included") as string[];
  const payment = [
    { key: "installments", Icon: Wallet },
    { key: "methods", Icon: CreditCard },
    { key: "noHidden", Icon: BadgeCheck },
  ] as const;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("pricing") }]} />

      <section className="pb-24">
        <Container>
          <PricingExplorer categories={categories} packages={packages} initialSlug={category ?? "b"} />

          <Reveal className="mx-auto mt-10 max-w-2xl">
            <p className="flex items-start justify-center gap-2 text-center text-sm text-ink-soft">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {t("note")}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand-950 py-24">
        <div aria-hidden className="absolute left-1/2 top-0 h-[26rem] w-[50rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl" />
        <Container className="relative grid gap-12 lg:grid-cols-2">
          <Reveal direction="left">
            <h2 className="text-3xl font-bold text-white">{t("includedTitle")}</h2>
            <ul className="mt-8 space-y-4">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-brand-100">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-accent-300" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid gap-4">
            {payment.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 120} direction="right">
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition-colors hover:bg-white/[0.08]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-300 to-accent-500 text-ink">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{t(`payment.${key}.title`)}</h3>
                    <p className="mt-1 text-brand-200/80">{t(`payment.${key}.text`)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Reveal className="text-center">
            <p className="text-lg text-ink-muted">
              {t("faqTeaser")}{" "}
              <Link href="/faq" className="font-semibold text-brand-700 underline decoration-accent-400 decoration-2 underline-offset-4 hover:text-brand-800">
                {t("faqLink")}
              </Link>
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
