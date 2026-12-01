// About us (luxe): photo hero, story with framed photo + stats, values, milestone timeline,
// team portraits (optional photos team-N.jpg, monogram fallback), fleet panorama with counts, CTA.
// Copy/team/fleet numbers are TEMPORARY placeholders.
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Bus, Car, HeartHandshake, Motorbike, ShieldCheck, Trophy, Truck } from "lucide-react";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { LuxeHeading } from "@/components/ui/LuxeHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { optionalPublicImage } from "@/lib/content/optional-image";
import { site } from "@/lib/content/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About.meta" });
  return { title: t("title"), description: t("description") };
}

// TEMPORARY fleet numbers
const fleet = [
  { key: "cars", Icon: Car, count: 8 },
  { key: "motorcycles", Icon: Motorbike, count: 6 },
  { key: "trucks", Icon: Truck, count: 2 },
  { key: "buses", Icon: Bus, count: 1 },
] as const;

const values = [
  { key: "safety", Icon: ShieldCheck },
  { key: "patience", Icon: HeartHandshake },
  { key: "results", Icon: Trophy },
] as const;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, stats] = await Promise.all([getTranslations("About"), getTranslations("Nav"), getTranslations("Home.stats")]);
  const timeline = t.raw("timeline") as { year: string; title: string; text: string }[];
  const team = (t.raw("team") as { name: string; role: string; specialty: string }[]).map((m, i) => ({
    ...m,
    photo: optionalPublicImage(`/images/site/team-${i + 1}.jpg`),
  }));

  return (
    <>
      <PageHeader image="aboutHero" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("about") }]} />

      {/* story */}
      <section className="relative overflow-hidden bg-white py-28 sm:py-36">
        <Container className="grid items-center gap-20 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div aria-hidden className="absolute -bottom-5 -left-5 h-full w-full rounded-[1.75rem] border border-gold-400/60" />
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-night/20">
                <SiteImage name="aboutStory" sizes="(min-width: 1024px) 40vw, 90vw" className="transition-transform duration-[2s] ease-out group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/50 to-transparent" />
              </div>
              <div className="absolute -right-4 -top-6 grid h-32 w-32 place-items-center rounded-full bg-night text-center text-white shadow-2xl ring-1 ring-gold-400/50 sm:-right-8">
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-gold-300">{t("sinceLabel")}</span>
                  <span className="block font-display text-4xl text-gold-200">2000</span>
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-8">
            <LuxeHeading eyebrow={t("storyEyebrow")} title={t("storyTitle")} align="left" />
            <Reveal delay={120}>
              <p className="mt-8 font-display text-2xl leading-[1.5] text-night sm:text-[1.7rem]">{t("storyP1")}</p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">{t("storyP2")}</p>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 grid grid-cols-3 border-t border-ivory-200">
                {[
                  { v: site.stats.students, s: "+", l: stats("students") },
                  { v: site.stats.passRate, s: "%", l: stats("passRate") },
                  { v: site.stats.instructors, s: "", l: stats("instructors") },
                ].map((x, i) => (
                  <div key={x.l} className={i > 0 ? "border-l border-ivory-200 px-4 pt-6 sm:px-6" : "pr-4 pt-6 sm:pr-6"}>
                    <dd className="font-display text-3xl font-medium text-night sm:text-4xl">
                      <CountUp value={x.v} suffix={x.s} />
                    </dd>
                    <dt className="mt-2 text-[11px] uppercase leading-snug tracking-[0.18em] text-ink-soft">{x.l}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* values */}
      <section className="bg-ivory py-28 sm:py-36">
        <Container>
          <LuxeHeading eyebrow={t("valuesEyebrow")} title={t("valuesTitle")} />
          <div className="mt-20 grid gap-px overflow-hidden rounded-2xl bg-ivory-200 md:grid-cols-3">
            {values.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 140} className="h-full">
                <div className="group h-full bg-ivory p-10 text-center transition-colors duration-500 hover:bg-white lg:p-14">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full text-gold-600 ring-1 ring-gold-400/60 transition-all duration-500 group-hover:bg-night group-hover:text-gold-300">
                    <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="mt-8 font-display text-3xl font-medium text-night">{t(`values.${key}.title`)}</h3>
                  <p className="mt-4 leading-relaxed text-ink-muted">{t(`values.${key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* timeline */}
      <section className="bg-white py-28 sm:py-36">
        <Container className="max-w-5xl">
          <LuxeHeading eyebrow={t("timelineEyebrow")} title={t("timelineTitle")} />
          <ol className="relative mt-20 space-y-16 before:absolute before:bottom-0 before:left-[11px] before:top-0 before:w-px before:bg-gradient-to-b before:from-gold-500 before:via-gold-300 before:to-ivory-200 sm:before:left-1/2">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <li key={item.year} className={`relative pl-14 sm:w-1/2 sm:pl-0 ${left ? "sm:pr-16 sm:text-right" : "sm:ml-auto sm:pl-16"}`}>
                  <span
                    aria-hidden
                    className={`absolute left-0 top-3 grid h-6 w-6 place-items-center rounded-full bg-white ring-1 ring-gold-400 ${left ? "sm:left-auto sm:-right-3" : "sm:-left-3"}`}
                  >
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                  </span>
                  <Reveal direction={left ? "left" : "right"}>
                    <p className="font-display text-5xl font-medium text-gold-500 sm:text-6xl">{item.year}</p>
                    <h3 className="mt-3 font-display text-2xl font-medium text-night">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* team */}
      <section className="relative overflow-hidden bg-night py-28 text-white sm:py-36">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
        <Container>
          <LuxeHeading eyebrow={t("teamEyebrow")} title={t("teamTitle")} subtitle={t("teamSubtitle")} tone="dark" />
          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 120}>
                <figure className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-night-800 ring-1 ring-white/10 transition-all duration-500 group-hover:ring-gold-300/50">
                    {m.photo ? (
                      <Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
                    ) : (
                      <div aria-hidden className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_35%,rgb(201_169_110/0.18),transparent_60%)]">
                        <span className="font-display text-[7rem] font-medium leading-none text-gold-300/80 transition-transform duration-700 group-hover:scale-110">
                          {m.name.charAt(0)}
                        </span>
                        <span className="absolute inset-6 rounded-xl border border-gold-300/15" />
                      </div>
                    )}
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/90 to-transparent" />
                  </div>
                  <figcaption className="mt-6">
                    <p className="font-display text-2xl text-white">{m.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gold-300">{m.role}</p>
                    <p className="mt-3 text-sm text-white/55">{m.specialty}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* fleet */}
      <section className="bg-white py-28 sm:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <LuxeHeading eyebrow={t("fleetEyebrow")} title={t("fleetTitle")} align="left" />
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-ink-muted">{t("fleetText")}</p>
            </Reveal>
          </div>
          <Reveal direction="scale" className="mt-16">
            <div className="relative overflow-hidden rounded-[2rem] bg-night">
              <div className="relative aspect-[4/5] sm:aspect-[21/9]">
                <SiteImage name="aboutFleet" sizes="(min-width: 1280px) 1200px, 100vw" className="animate-slow-zoom" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-night/10" />
              </div>
              <dl className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-3 sm:inset-x-8 sm:bottom-8 lg:grid-cols-4">
                {fleet.map(({ key, Icon, count }) => (
                  <div key={key} className="rounded-2xl bg-night/50 p-5 text-white ring-1 ring-white/15 backdrop-blur-md">
                    <Icon className="h-6 w-6 text-gold-300" strokeWidth={1.5} aria-hidden />
                    <dd className="mt-3 font-display text-4xl text-gold-100">
                      <CountUp value={count} />
                    </dd>
                    <dt className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">{t(`fleet.${key}`)}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand title={t("ctaTitle")} text={t("ctaText")} button={t("ctaButton")} />
    </>
  );
}
