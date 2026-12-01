// Home hero: full-height night photo (slot homeHero) with slow zoom, serif headline with gold italic, CTAs and a stats ribbon.
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { site } from "@/lib/content/site";

export function HeroSection() {
  const t = useTranslations("Home.hero");
  const s = useTranslations("Home.stats");
  const stats = [
    { value: site.stats.years, suffix: "+", label: s("years") },
    { value: site.stats.students, suffix: "+", label: s("students") },
    { value: site.stats.passRate, suffix: "%", label: s("passRate") },
    { value: site.stats.instructors, suffix: "", label: s("instructors") },
  ];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute inset-0 -z-10 animate-slow-zoom">
        <SiteImage name="homeHero" sizes="100vw" priority className="object-[70%_center]" />
      </div>
      {/* legibility + vignette */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-night/30 lg:from-night/95 lg:from-25% lg:via-night/60 lg:via-50% lg:to-night/10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-night to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(5_7_15/0.7)_100%)]" />

      <Container className="flex flex-1 flex-col justify-center pb-16 pt-36">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
              <span className="h-px w-12 bg-gold-300/60" />
              {t("eyebrow")}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-8 font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.5rem]">
              <span className="block">{t("titleLine1")}</span>
              <span className="block bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 bg-clip-text pb-2 italic text-transparent">{t("titleLine2")}</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">{t("subtitle")}</p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <ButtonLink href="/pre-registration" variant="gold" size="lg" shine>
                {t("ctaPrimary")}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/licenses" variant="outlineLight" size="lg">
                {t("ctaSecondary")}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* stats ribbon */}
      <div className="border-t border-white/10 bg-night/40 backdrop-blur-sm">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={480 + i * 90} className={i > 0 ? "lg:border-l lg:border-white/10" : undefined}>
                <div className="px-2 py-7 lg:px-8">
                  <dd className="font-display text-4xl font-medium text-gold-200 sm:text-5xl">
                    <CountUp value={st.value} suffix={st.suffix} />
                  </dd>
                  <dt className="mt-2 text-xs uppercase tracking-[0.2em] text-white/55">{st.label}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </div>

      {/* scroll cue */}
      <div aria-hidden className="absolute bottom-40 right-8 hidden flex-col items-center gap-4 lg:flex">
        <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50 [writing-mode:vertical-rl]">{t("scroll")}</span>
        <span className="relative h-16 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-gold-300" />
        </span>
      </div>
    </section>
  );
}
