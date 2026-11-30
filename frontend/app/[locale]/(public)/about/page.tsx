// About us: story with stats, values, timeline, team, fleet and CTA. Copy/team/fleet are TEMPORARY placeholders.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Bus, Car, HeartHandshake, Motorbike, ShieldCheck, Trophy, Truck } from "lucide-react";
import { HeroIllustration } from "@/components/features/home/HeroIllustration";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/content/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About.meta" });
  return { title: t("title"), description: t("description") };
}

const avatarColors = ["from-brand-500 to-brand-800", "from-accent-400 to-accent-600", "from-emerald-400 to-emerald-600", "from-rose-400 to-rose-600"];

// TEMPORARY fleet numbers
const fleet = [
  { key: "cars", Icon: Car, count: 8 },
  { key: "motorcycles", Icon: Motorbike, count: 6 },
  { key: "trucks", Icon: Truck, count: 2 },
  { key: "buses", Icon: Bus, count: 1 },
] as const;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, stats] = await Promise.all([getTranslations("About"), getTranslations("Nav"), getTranslations("Home.stats")]);
  const timeline = t.raw("timeline") as { year: string; title: string; text: string }[];
  const team = t.raw("team") as { name: string; role: string; specialty: string }[];
  const values = [
    { key: "safety", Icon: ShieldCheck },
    { key: "patience", Icon: HeartHandshake },
    { key: "results", Icon: Trophy },
  ] as const;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("about") }]} />

      {/* story */}
      <section className="pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="relative">
              <div className="rounded-[2rem] bg-white p-2 shadow-2xl shadow-brand-900/15 ring-1 ring-slate-900/5">
                <HeroIllustration />
              </div>
              <div className="absolute -bottom-8 -right-4 animate-float rounded-2xl bg-brand-700 px-6 py-5 text-white shadow-xl sm:-right-8">
                <p className="text-4xl font-extrabold">
                  <CountUp value={site.stats.years} suffix="+" />
                </p>
                <p className="text-sm text-brand-100">{stats("years")}</p>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t("storyTitle")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">{t("storyP1")}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">{t("storyP2")}</p>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {[
                { v: site.stats.students, s: "+", l: stats("students") },
                { v: site.stats.passRate, s: "%", l: stats("passRate") },
                { v: site.stats.instructors, s: "", l: stats("instructors") },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl bg-brand-50 p-4">
                  <dt className="sr-only">{x.l}</dt>
                  <dd className="text-2xl font-extrabold text-brand-700 sm:text-3xl">
                    <CountUp value={x.v} suffix={x.s} />
                  </dd>
                  <p className="mt-1 text-xs leading-snug text-ink-muted">{x.l}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* values */}
      <section className="bg-gradient-to-b from-brand-50/70 to-white py-24">
        <Container>
          <SectionHeading eyebrow={t("eyebrow")} title={t("valuesTitle")} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 120}>
                <div className="group h-full rounded-3xl border border-slate-200 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-brand-700/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-8 w-8" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-ink">{t(`values.${key}.title`)}</h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">{t(`values.${key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* timeline */}
      <section className="py-24">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="2000 — 2026" title={t("timelineTitle")} />
          <ol className="relative mt-16 space-y-12 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-1 before:rounded-full before:bg-[repeating-linear-gradient(to_bottom,var(--color-accent-400)_0_14px,transparent_14px_24px)] sm:before:left-1/2 sm:before:-translate-x-1/2">
            {timeline.map((item, i) => (
              <li key={item.year} className={`relative pl-16 sm:w-1/2 sm:pl-0 ${i % 2 === 0 ? "sm:pr-14 sm:text-right" : "sm:ml-auto sm:pl-14"}`}>
                <span
                  aria-hidden
                  className={`absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-brand-700 ring-8 ring-white ${i % 2 === 0 ? "sm:left-auto sm:-right-[1.375rem]" : "sm:-left-[1.375rem]"}`}
                >
                  <span className="h-3 w-3 rounded-full bg-accent-400" />
                </span>
                <Reveal direction={i % 2 === 0 ? "left" : "right"}>
                  <p className="text-sm font-bold text-brand-600">{item.year}</p>
                  <h3 className="mt-1 text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-ink-muted">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* team */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading eyebrow={t("eyebrow")} title={t("teamTitle")} subtitle={t("teamSubtitle")} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <div className="group h-full overflow-hidden rounded-3xl bg-white text-center shadow-sm ring-1 ring-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className={`relative h-36 bg-gradient-to-br ${avatarColors[i % avatarColors.length]}`}>
                    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.25)_1px,transparent_0)] [background-size:16px_16px]" />
                  </div>
                  <span className="relative mx-auto -mt-12 grid h-24 w-24 place-items-center rounded-full bg-white text-3xl font-extrabold text-brand-700 shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105">
                    {m.name.charAt(0)}
                  </span>
                  <div className="px-6 pb-8 pt-4">
                    <h3 className="text-lg font-bold text-ink">{m.name}</h3>
                    <p className="text-sm font-medium text-brand-600">{m.role}</p>
                    <p className="mt-2 text-sm text-ink-muted">{m.specialty}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* fleet */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow={t("eyebrow")} title={t("fleetTitle")} />
          <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {fleet.map(({ key, Icon, count }, i) => (
              <Reveal key={key} delay={i * 100} direction="scale">
                <div className="group rounded-3xl border border-slate-200 bg-white p-8 text-center transition-all duration-300 hover:border-brand-300 hover:shadow-xl">
                  <Icon className="mx-auto h-12 w-12 text-brand-600 transition-transform duration-500 group-hover:translate-x-2" strokeWidth={1.5} aria-hidden />
                  <p className="mt-4 text-4xl font-extrabold text-ink">
                    <CountUp value={count} />
                  </p>
                  <p className="mt-1 text-ink-muted">{t(`fleet.${key}`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={t("ctaTitle")} text={t("ctaText")} button={t("ctaButton")} />
    </>
  );
}
