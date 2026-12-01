// FAQ (luxe): photo hero, two-column explorer (search + topics | grouped accordion) from GET /api/faqs,
// closing CTA. Emits FAQPage JSON-LD for search engines.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FaqAccordion } from "@/components/features/faq/FaqAccordion";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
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
      <PageHeader image="faqHero" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("faq") }]} />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <FaqAccordion faqs={faqs} />
        </Container>
      </section>

      <CtaBand title={t("stillTitle")} text={t("stillText")} button={t("stillButton")} href="/contact" callLabel={t("callUs", { phone: site.phone })} />
    </>
  );
}
