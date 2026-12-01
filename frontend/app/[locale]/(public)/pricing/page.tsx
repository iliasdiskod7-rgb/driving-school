// Pricing (luxe): photo hero, category explorer with packages (API), inclusions + payment on night,
// payment FAQs from the API (category "Πληρωμές"/"Payments"), closing CTA.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, BadgeCheck, CreditCard, Wallet } from "lucide-react";
import { PricingExplorer } from "@/components/features/pricing/PricingExplorer";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { LuxeHeading } from "@/components/ui/LuxeHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { getCoursePackages } from "@/services/course-packages.service";
import { getFaqs } from "@/services/faq.service";
import { getLicenseCategories } from "@/services/license-categories.service";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pricing.meta" });
  return { title: t("title"), description: t("description") };
}

const PAYMENT_CATEGORIES = ["Πληρωμές", "Payments"];

export default async function PricingPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);
  const [t, nav, cta, categories, packages, faqs] = await Promise.all([
    getTranslations("Pricing"),
    getTranslations("Nav"),
    getTranslations("Home.cta"),
    getLicenseCategories(locale),
    getCoursePackages(locale),
    getFaqs(locale),
  ]);
  const included = t.raw("included") as string[];
  const paymentFaqs = faqs.filter((f) => f.category && PAYMENT_CATEGORIES.includes(f.category)).slice(0, 3);
  const payment = [
    { key: "installments", Icon: Wallet },
    { key: "methods", Icon: CreditCard },
    { key: "noHidden", Icon: BadgeCheck },
  ] as const;

  return (
    <>
      <PageHeader image="pricingHero" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("pricing") }]} />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <PricingExplorer categories={categories} packages={packages} initialSlug={category ?? "b"} />
          <Reveal className="mx-auto mt-14 max-w-2xl">
            <p className="text-center font-display text-sm italic text-ink-soft">* {t("note")}</p>
          </Reveal>
        </Container>
      </section>

      {/* inclusions + payment */}
      <section className="relative overflow-hidden bg-night py-28 text-white sm:py-36">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
        <Container className="relative grid gap-20 lg:grid-cols-2 lg:gap-24">
          <div>
            <LuxeHeading eyebrow={t("includedEyebrow")} title={t("includedTitle")} align="left" tone="dark" />
            <ul className="mt-12 border-t border-white/10">
              {included.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 90} className="flex items-center gap-6 border-b border-white/10 py-6">
                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400" aria-hidden />
                    <span className="text-lg text-white/85">{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <LuxeHeading eyebrow={t("paymentEyebrow")} title={t("paymentTitle")} align="left" tone="dark" />
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10">
              {payment.map(({ key, Icon }, i) => (
                <Reveal key={key} delay={i * 120} direction="right">
                  <div className="group flex items-start gap-6 bg-night p-8 transition-colors duration-500 hover:bg-night-900">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 ring-gold-400/50 text-gold-300 transition-colors group-hover:bg-gold-400 group-hover:text-night">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-medium">{t(`payment.${key}.title`)}</h3>
                      <p className="mt-2 leading-relaxed text-white/60">{t(`payment.${key}.text`)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* payment FAQs */}
      {paymentFaqs.length > 0 && (
        <section className="bg-ivory py-24 sm:py-32">
          <Container>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <LuxeHeading eyebrow={t("faqEyebrow")} title={t("faqTitle")} align="left" />
              <Reveal>
                <Link href="/faq" className="group inline-flex items-center gap-3 border-b border-night/20 pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-night transition-colors hover:border-gold-500 hover:text-gold-600">
                  {t("faqLink")}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </Reveal>
            </div>
            <dl className="mt-16 grid gap-10 md:grid-cols-3">
              {paymentFaqs.map((f, i) => (
                <Reveal key={f.id} delay={i * 120} className="border-t border-gold-400/60 pt-8">
                  <dt className="font-display text-2xl font-medium leading-snug text-night">{f.question}</dt>
                  <dd className="mt-4 leading-relaxed text-ink-muted">{f.answer}</dd>
                </Reveal>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <CtaBand title={cta("title")} text={cta("text")} button={cta("button")} className={paymentFaqs.length > 0 ? "bg-ivory pb-28 sm:pb-36" : undefined} />
    </>
  );
}
