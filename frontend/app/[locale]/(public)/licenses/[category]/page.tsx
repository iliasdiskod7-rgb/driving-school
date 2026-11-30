// Licence category details (GET /api/license-categories/{slug}): facts, description, requirements, journey, packages.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, BookOpen, Cake, CheckCircle2, Euro, Route } from "lucide-react";
import { PackageCard, popularIndex } from "@/components/features/pricing/PackageCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleIcon } from "@/components/ui/VehicleIcon";
import { Link } from "@/i18n/navigation";
import { vehicleFor } from "@/lib/content/licenses";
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
    { Icon: Cake, label: t("minAge"), value: t("years", { age: category.minimumAge }) },
    { Icon: BookOpen, label: t("theoryLessons"), value: String(category.requiredTheoryLessons) },
    { Icon: Route, label: t("practicalLessons"), value: String(category.requiredPracticalLessons) },
    ...(category.startingPrice != null ? [{ Icon: Euro, label: t("startingPrice"), value: formatPrice(category.startingPrice, locale) }] : []),
  ];

  return (
    <>
      <PageHeader
        eyebrow={`${nav("licenses")} · ${category.code}`}
        title={category.name}
        subtitle={category.description}
        crumbs={[{ label: nav("home"), href: "/" }, { label: nav("licenses"), href: "/licenses" }, { label: category.code }]}
      >
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <Icon className="h-6 w-6 text-brand-600" aria-hidden />
              <p className="mt-3 text-2xl font-extrabold text-ink">{value}</p>
              <p className="text-sm text-ink-soft">{label}</p>
            </div>
          ))}
        </div>
      </PageHeader>

      {/* big vehicle badge + requirements */}
      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-5">
          <Reveal direction="left" className="lg:col-span-2">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 text-white shadow-2xl shadow-brand-900/25">
              <span aria-hidden className="absolute -bottom-10 -right-4 select-none text-[14rem] font-black leading-none text-white/10">{category.code}</span>
              <div aria-hidden className="absolute -left-10 -top-10 h-48 w-48 animate-blob rounded-full bg-accent-400/25 blur-2xl" />
              <div className="relative animate-float">
                <VehicleIcon kind={vehicleFor(category.code)} className="h-40 w-40" strokeWidth={1.25} />
              </div>
              <div aria-hidden className="absolute inset-x-8 bottom-10 h-1 overflow-hidden rounded-full">
                <svg className="h-1 w-full" preserveAspectRatio="none">
                  <line x1="0" y1="2" x2="100%" y2="2" stroke="#fbbf24" strokeWidth={4} strokeDasharray="28 22" className="animate-road" />
                </svg>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-3">
            <div className="h-full rounded-[2rem] border border-slate-200 bg-white p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-ink">{t("requirementsTitle")}</h2>
              <ul className="mt-6 space-y-4">
                {requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 text-2xl font-bold text-ink">{t("processTitle")}</h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {process.map((step, i) => (
                  <li key={step.title} className="flex gap-4 rounded-2xl bg-slate-50 p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-700 text-sm font-extrabold text-white">{i + 1}</span>
                    <span>
                      <span className="block font-semibold text-ink">{step.title}</span>
                      <span className="block text-sm text-ink-muted">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* packages */}
      <section className="bg-gradient-to-b from-brand-50/60 to-white py-24">
        <Container>
          <SectionHeading eyebrow={category.code} title={t("packagesTitle")} subtitle={t("packagesSubtitle")} />
          {packages.length > 0 ? (
            <div className="mx-auto mt-16 flex max-w-6xl flex-wrap items-stretch justify-center gap-8 pt-4">
              {packages.map((p, i) => (
                <Reveal key={p.id} delay={i * 120} className="w-full sm:w-[21rem]">
                  <PackageCard pkg={p} popular={i === popularIndex(packages.length)} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mx-auto mt-10 max-w-xl text-center text-ink-muted">{t("noPackages")}</p>
          )}
        </Container>
      </section>

      {/* other categories */}
      <section className="py-20">
        <Container>
          <Reveal>
            <h2 className="text-xl font-bold text-ink">{t("otherTitle")}</h2>
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {all
              .filter((c) => c.slug !== category.slug)
              .map((c, i) => (
                <Reveal key={c.id} delay={i * 40}>
                  <Link
                    href={`/licenses/${c.slug}`}
                    className="group inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-2 pl-2 pr-4 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                      <VehicleIcon kind={vehicleFor(c.code)} className="h-4 w-4" />
                    </span>
                    <span className="font-extrabold">{c.code}</span>
                    <span className="hidden text-ink-muted sm:inline">{c.name}</span>
                    <ArrowRight className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </Reveal>
              ))}
          </div>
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
