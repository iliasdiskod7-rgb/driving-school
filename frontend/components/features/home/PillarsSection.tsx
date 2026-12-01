// Three pillars of the experience on a dark band: photo (slots pillar*), gold serif numerals, hairline dividers.
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SiteImageKey } from "@/lib/content/images";
import { LuxeHeading } from "@/components/ui/LuxeHeading";

const keys = ["instructors", "fleet", "method"] as const;
const photos: Record<(typeof keys)[number], SiteImageKey> = { instructors: "pillarInstructors", fleet: "pillarFleet", method: "pillarMethod" };

export function PillarsSection() {
  const t = useTranslations("Home.pillars");

  return (
    <section className="relative overflow-hidden bg-night py-28 text-white sm:py-36">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-400/10 blur-3xl" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
      <Container className="relative">
        <LuxeHeading eyebrow={t("eyebrow")} title={t("title")} tone="dark" />
        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
          {keys.map((k, i) => (
            <Reveal key={k} delay={i * 150} className="h-full">
              <article className="group relative flex h-full flex-col bg-night transition-colors duration-500 hover:bg-night-900">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SiteImage name={photos[k]} sizes="(min-width: 768px) 33vw, 100vw" className="opacity-80 transition-all duration-[1.5s] ease-out group-hover:scale-105 group-hover:opacity-100" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                </div>
                <div className="relative -mt-16 flex-1 p-10 pt-0 lg:p-12 lg:pt-0">
                <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-gold-300 transition-transform duration-700 group-hover:scale-x-100" />
                <span className="block bg-gradient-to-b from-gold-200 to-gold-500 bg-clip-text font-display text-7xl font-medium text-transparent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 font-display text-2xl font-medium text-white">{t(`items.${k}.title`)}</h3>
                <p className="mt-4 leading-relaxed text-white/60">{t(`items.${k}.text`)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
