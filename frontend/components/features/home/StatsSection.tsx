// Stats strip overlapping the hero: animated counters (temporary numbers from lib/content/site.ts).
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";

export function StatsSection() {
  const t = useTranslations("Home.stats");
  const stats = [
    { value: site.stats.years, suffix: "+", label: t("years") },
    { value: site.stats.students, suffix: "+", label: t("students") },
    { value: site.stats.passRate, suffix: "%", label: t("passRate") },
    { value: site.stats.instructors, suffix: "", label: t("instructors") },
  ];

  return (
    <section className="relative z-10 -mt-14 lg:-mt-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200/70 shadow-xl shadow-brand-900/5 ring-1 ring-slate-900/5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white px-6 py-8 text-center">
                <p className="bg-gradient-to-br from-brand-600 to-brand-900 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-ink-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
