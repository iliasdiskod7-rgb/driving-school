// "How it works": four numbered steps joined by a dashed "road" line.
import { useTranslations } from "next-intl";
import { BookOpen, ClipboardCheck, KeyRound, Route } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { key: "register", Icon: ClipboardCheck },
  { key: "theory", Icon: BookOpen },
  { key: "practice", Icon: Route },
  { key: "exam", Icon: KeyRound },
] as const;

export function StepsSection() {
  const t = useTranslations("Home.steps");

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting road line (desktop) */}
          <div aria-hidden className="absolute left-[12%] right-[12%] top-10 hidden h-1 rounded-full bg-[repeating-linear-gradient(90deg,var(--color-accent-400)_0_18px,transparent_18px_30px)] lg:block" />

          {steps.map(({ key, Icon }, i) => (
            <li key={key}>
              <Reveal delay={i * 150} className="relative flex flex-col items-center text-center">
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white shadow-lg shadow-brand-900/10 ring-1 ring-slate-900/5">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-700 text-white">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-accent-400 text-sm font-extrabold text-ink ring-4 ring-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-lg font-bold text-ink">{t(`items.${key}.title`)}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-ink-muted">{t(`items.${key}.text`)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
