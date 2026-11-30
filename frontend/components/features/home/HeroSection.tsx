// Home hero: headline + CTAs on the left, animated driving scene with floating info cards on the right.
import { useTranslations } from "next-intl";
import { ArrowRight, CalendarClock, Sparkles, Star, Trophy } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";
import { HeroIllustration } from "./HeroIllustration";

export function HeroSection() {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative overflow-hidden pb-28 pt-32 sm:pt-36 lg:pb-36 lg:pt-40">
      {/* animated background blobs + subtle dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-24 h-[28rem] w-[28rem] animate-blob rounded-full bg-brand-200/60 blur-3xl" />
        <div className="absolute -right-24 top-40 h-[24rem] w-[24rem] animate-blob rounded-full bg-accent-300/30 blur-3xl [animation-delay:-6s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(37_80_233/0.08)_1px,transparent_0)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t("badge")}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {t("titleStart")}{" "}
              <span className="relative whitespace-nowrap text-brand-700">
                {t("titleHighlight")}
                <svg viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-accent-400" aria-hidden>
                  <path d="M2 10 Q150 -2 298 8" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" className="[stroke-dasharray:320] [stroke-dashoffset:320] animate-[draw_1.2s_ease-out_0.6s_forwards]" />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{t("subtitle")}</p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/pre-registration" size="lg" shine>
                {t("ctaPrimary")}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/licenses" size="lg" variant="outline">
                {t("ctaSecondary")}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex items-center gap-3 text-sm text-ink-muted">
              <div className="flex -space-x-2">
                {["bg-brand-400", "bg-accent-400", "bg-emerald-400", "bg-rose-400"].map((c, i) => (
                  <span key={c} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white text-xs font-bold text-white ${c}`}>
                    {"ΜΝΕΓ"[i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex text-accent-400" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p>{t("rating")}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal direction="scale" delay={200} className="relative">
          <div className="relative rounded-[2rem] bg-white p-2 shadow-2xl shadow-brand-900/15 ring-1 ring-slate-900/5">
            <HeroIllustration />
          </div>

          <div className="absolute -bottom-6 -left-4 animate-float rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-900/5 sm:-left-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-400/20 text-accent-600">
                <Trophy className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-medium text-ink-soft">{t("floatingPass")}</p>
                <p className="text-2xl font-extrabold text-ink">{site.stats.passRate}%</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 -top-6 animate-float-delayed rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-900/5 sm:-right-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-brand-700">
                <CalendarClock className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-medium text-ink-soft">{t("floatingNext")}</p>
                <p className="text-sm font-bold text-ink">{t("floatingNextValue")}</p>
              </div>
              <Sparkles className="h-4 w-4 text-accent-500" aria-hidden />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
