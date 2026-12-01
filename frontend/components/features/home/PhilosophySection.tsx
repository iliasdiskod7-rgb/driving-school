// Founder's philosophy: framed portrait photo (slot homePhilosophy) beside an oversized serif quote and signature.
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";

export function PhilosophySection() {
  const t = useTranslations("Home.philosophy");

  return (
    <section className="relative overflow-hidden bg-ivory py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-gold-200/30 blur-3xl" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-12">
        <Reveal direction="left" className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:mx-0">
            <div aria-hidden className="absolute -bottom-5 -right-5 h-full w-full rounded-[1.75rem] border border-gold-400/60" />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-night/20">
              <SiteImage name="homePhilosophy" sizes="(min-width: 1024px) 40vw, 90vw" className="transition-transform duration-[2s] ease-out group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent" />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">
              <span className="h-px w-10 bg-gold-500/60" />
              {t("eyebrow")}
            </p>
            <span aria-hidden className="mt-4 block select-none font-display text-[7rem] leading-[0.6] text-gold-300/70">“</span>
          </Reveal>
          <Reveal delay={120}>
            <blockquote className="font-display text-3xl font-normal leading-[1.3] text-night sm:text-[2.6rem]">{t("quote")}</blockquote>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ink-muted">{t("text")}</p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-12 flex items-center gap-5">
              <span className="h-px w-16 bg-gold-500" />
              <div>
                <p className="font-display text-2xl italic text-night">{t("signature")}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-ink-soft">{t("signatureRole")}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
