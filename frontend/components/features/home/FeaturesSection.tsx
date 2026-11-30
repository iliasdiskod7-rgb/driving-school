// "Why us" section: six benefit cards on a dark band with glowing hover states.
import { useTranslations } from "next-intl";
import { BadgeEuro, CalendarClock, Car, GraduationCap, Laptop, Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  { key: "vehicles", Icon: Car },
  { key: "schedule", Icon: CalendarClock },
  { key: "theory", Icon: Laptop },
  { key: "instructors", Icon: GraduationCap },
  { key: "pricing", Icon: BadgeEuro },
  { key: "support", Icon: Trophy },
] as const;

export function FeaturesSection() {
  const t = useTranslations("Home.features");

  return (
    <section className="relative overflow-hidden bg-brand-950 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <Container className="relative">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} tone="light" />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={(i % 3) * 120}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-300/40 hover:bg-white/[0.07]">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-300 to-accent-500 text-ink shadow-lg shadow-accent-500/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{t(`items.${key}.title`)}</h3>
                <p className="mt-2 leading-relaxed text-brand-200/80">{t(`items.${key}.text`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
