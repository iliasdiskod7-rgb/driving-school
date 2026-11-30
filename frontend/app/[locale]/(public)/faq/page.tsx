// FAQ page (GET /api/faqs): searchable accordion + contact card. Emits FAQPage JSON-LD for search engines.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MessageCircleQuestion, Phone } from "lucide-react";
import { FaqAccordion } from "@/components/features/faq/FaqAccordion";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";
import { getFaqs } from "@/services/faq.service";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Faq.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, faqs] = await Promise.all([getTranslations("Faq"), getTranslations("Nav"), getFaqs(locale)]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("faq") }]} />

      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <FaqAccordion faqs={faqs} />
          </Reveal>

          <Reveal direction="right">
            <aside className="sticky top-28 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white shadow-2xl shadow-brand-900/25">
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 animate-blob rounded-full bg-accent-400/25 blur-2xl" />
              <MessageCircleQuestion className="relative h-12 w-12 text-accent-300" aria-hidden />
              <h2 className="relative mt-5 text-2xl font-bold">{t("stillTitle")}</h2>
              <p className="relative mt-2 text-brand-100">{t("stillText")}</p>
              <ButtonLink href="/contact" variant="accent" size="lg" shine className="relative mt-6 w-full">
                {t("stillButton")}
              </ButtonLink>
              <a href={site.phoneHref} className="relative mt-4 flex items-center justify-center gap-2 text-sm text-brand-100 transition-colors hover:text-white">
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone}
              </a>
            </aside>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
