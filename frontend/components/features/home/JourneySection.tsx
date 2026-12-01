// Four-step journey on ivory: a gold line draws across, each step marked by a ringed node.
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { LuxeHeading } from "@/components/ui/LuxeHeading";

const steps = ["register", "theory", "practice", "exam"] as const;

export function JourneySection() {
  const t = useTranslations("Home.journey");

  return (
    <section className="bg-ivory py-28 sm:py-36">
      <Container>
        <LuxeHeading eyebrow={t("eyebrow")} title={t("title")} />
        <div className="relative mt-20">
          <div aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-ivory-200 lg:block" />
          <Reveal direction="left" className="absolute left-0 right-0 top-[11px] hidden lg:block">
            <div className="h-px bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
          </Reveal>
          <ol className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {steps.map((k, i) => (
              <li key={k}>
                <Reveal delay={200 + i * 180}>
                  <span className="relative grid h-6 w-6 place-items-center rounded-full bg-ivory ring-1 ring-gold-400">
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                  </span>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-3xl font-medium text-night">{t(`items.${k}.title`)}</h3>
                  <p className="mt-4 leading-relaxed text-ink-muted">{t(`items.${k}.text`)}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
