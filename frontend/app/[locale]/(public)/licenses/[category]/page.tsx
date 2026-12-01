// Licence category details (luxe): photo hero with facts ribbon, documents + journey, packages, other categories, CTA.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { PackageCard, popularIndex } from "@/components/features/pricing/PackageCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { LuxeHeading } from "@/components/ui/LuxeHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { Link } from "@/i18n/navigation";
import { licenseImageKey } from "@/lib/content/images";
import { formatPrice } from "@/lib/utils/format";
import { getLicenseCategories, getLicenseCategory } from "@/services/license-categories.service";

type Props = { params: Promise<{ locale: string; category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  const data = await getLicenseCategory(category, locale);
  if (!data) return {};
  return { title: `${data.category.name} | ${locale === "en" ? "Horizon" : "Ορίζων"}`, description: data.category.description };
}

export default async function LicenseDetailsPage({ params }: Props) {
  const { locale, category: slug } = await params;
  setRequestLocale(locale);

  const [data, all, t, nav] = await Promise.all([
    getLicenseCategory(slug, locale),
    getLicenseCategories(locale),
    getTranslations("LicenseDetails"),
    getTranslations("Nav"),
  ]);
  if (!data) notFound();

  const { category, packages } = data;
  const process = t.raw("process") as { title: string; text: string }[];
  const requirements = t.raw("requirements") as string[];
  const facts = [
    { label: t("minAge"), value: t("years", { age: category.minimumAge }) },
    { label: t("theoryLessons"), value: String(category.requiredTheoryLessons) },
    { label: t("practicalLessons"), value: String(category.requiredPracticalLessons) },
    ...(category.startingPrice != null ? [{ label: t("startingPrice"), value: formatPrice(category.startingPrice, locale) }] : []),
  ];

  return (
    <>
      <PageHeader
        image={licenseImageKey(category.slug)}
        eyebrow={`${t("licence")} · ${category.code}`}
        title={category.name}
        subtitle={category.description}
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("licenses"), href: "/licenses" }, { label: category.code }]}
      >
        <dl className="mt-16 grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} className={i > 0 ? "py-7 lg:border-l lg:border-white/10 lg:px-8" : "py-7 lg:pr-8"}>
              <dd className="font-display text-4xl font-medium text-gold-200">{f.value}</dd>
              <dt className="mt-2 text-xs uppercase tracking-[0.2em] text-white/55">{f.label}</dt>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* documents + journey */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-20 lg:grid-cols-2 lg:gap-24">
          <div>
            <LuxeHeading eyebrow={t("requirementsEyebrow")} title={t("requirementsTitle")} align="left" />
            <ol className="mt-12 border-t border-ivory-200">
              {requirements.map((r, i) => (
                <li key={r}>
                  <Reveal delay={i * 90} className="flex items-baseline gap-6 border-b border-ivory-200 py-6">
                    <span className="font-display text-2xl italic text-gold-500">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-lg text-night">{r}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <LuxeHeading eyebrow={t("processEyebrow")} title={t("processTitle")} align="left" />
            <ol className="relative mt-12 space-y-10 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-gradient-to-b before:from-gold-500 before:via-gold-300 before:to-ivory-200">
              {process.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 120} className="relative pl-14">
                    <span className="absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full bg-white ring-1 ring-gold-400">
                      <span className="h-2 w-2 rounded-full bg-gold-500" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-display text-2xl font-medium text-night">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* packages */}
      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <LuxeHeading eyebrow={t("packagesEyebrow")} title={t("packagesTitle")} subtitle={t("packagesSubtitle")} />
          {packages.length > 0 ? (
            <div className="mx-auto mt-20 flex max-w-6xl flex-wrap items-stretch justify-center gap-8 pt-4">
              {packages.map((p, i) => (
                <Reveal key={p.id} delay={i * 140} className="w-full sm:w-[22rem]">
                  <PackageCard pkg={p} popular={i === popularIndex(packages.length)} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mx-auto mt-12 max-w-xl text-center text-lg text-ink-muted">{t("noPackages")}</p>
          )}
        </Container>
      </section>

      {/* other categories */}
      <section className="bg-white py-24 sm:py-28">
        <Container>
          <LuxeHeading eyebrow={t("otherEyebrow")} title={t("otherTitle")} align="left" />
          <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 [scrollbar-width:thin]">
            {all
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <li key={c.id} className="w-64 shrink-0 snap-start">
                  <Link href={`/licenses/${c.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night">
                      <SiteImage name={licenseImageKey(c.slug)} sizes="16rem" className="transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
                      <span className="absolute bottom-3 left-4 font-display text-4xl text-white">{c.code}</span>
                      <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition-all group-hover:bg-gold-400 group-hover:text-night">
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                    <p className="mt-4 font-display text-lg text-night transition-colors group-hover:text-gold-600">{c.name.replace(/\s*\([^)]*\)$/, "")}</p>
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={t("ctaTitle", { code: category.code })}
        text={t("ctaText")}
        button={t("ctaButton", { code: category.code })}
        href={`/pre-registration?category=${category.slug}`}
      />
    </>
  );
}
