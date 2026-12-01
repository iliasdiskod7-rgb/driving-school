// Contact (luxe): Acropolis-at-night hero, contact details as an elegant list beside the message form,
// a dark-tinted Google map of the school (point in lib/content/site.ts), closing CTA.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { ContactMap } from "@/components/features/contact/ContactMap";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { LuxeHeading } from "@/components/ui/LuxeHeading";
import { Reveal } from "@/components/ui/Reveal";
import { mapUrls, site } from "@/lib/content/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, cta] = await Promise.all([getTranslations("Contact"), getTranslations("Nav"), getTranslations("Home.cta")]);
  const lang = locale === "en" ? "en" : "el";

  const details = [
    { label: t("phone"), value: site.phone, href: site.phoneHref },
    { label: t("email"), value: site.email, href: `mailto:${site.email}` },
    { label: t("address"), value: site.address[lang], href: mapUrls.directions, external: true },
    { label: t("hours"), value: site.hours[lang] },
  ];

  return (
    <>
      <PageHeader image="contactHero" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("contact") }]} />

      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <LuxeHeading eyebrow={t("infoEyebrow")} title={t("infoTitle")} align="left" />
            <dl className="mt-12 border-t border-ivory-200">
              {details.map((d, i) => (
                <Reveal key={d.label} delay={i * 90}>
                  <div className="group border-b border-ivory-200 py-6">
                    <dt className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">{d.label}</dt>
                    <dd className="mt-2">
                      {d.href ? (
                        <a
                          href={d.href}
                          target={d.external ? "_blank" : undefined}
                          rel={d.external ? "noreferrer" : undefined}
                          className="inline-flex items-start gap-2 font-display text-2xl leading-snug text-night transition-colors hover:text-gold-600"
                        >
                          {d.value}
                          <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                        </a>
                      ) : (
                        <span className="font-display text-2xl leading-snug text-night">{d.value}</span>
                      )}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>

          <Reveal direction="right" className="lg:col-span-7">
            <div className="rounded-[2rem] border border-ivory-200 bg-ivory/50 p-6 sm:p-12">
              <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">
                <span className="h-px w-10 bg-gold-500/60" />
                {t("formEyebrow")}
              </p>
              <h2 className="mt-5 font-display text-4xl font-medium text-night">{t("formTitle")}</h2>
              <p className="mt-3 text-ink-muted">{t("formSubtitle")}</p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <LuxeHeading eyebrow={t("mapEyebrow")} title={t("mapTitle")} />
          <Reveal direction="scale" className="mt-16">
            <ContactMap />
          </Reveal>
        </Container>
      </section>

      <CtaBand title={cta("title")} text={cta("text")} button={cta("button")} className="bg-ivory pb-28 sm:pb-36" />
    </>
  );
}
