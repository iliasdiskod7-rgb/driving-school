// Student appointments (luxe): upcoming bookings (cancel when ≥24 h away) and history.
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarPlus, Info } from "lucide-react";
import { AppointmentCard } from "@/components/features/student/AppointmentCard";
import { DashPageHeader } from "@/components/features/student/DashPageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { serverApiGet } from "@/lib/api/server";
import { me } from "@/services/student.service";
import type { Appointment } from "@/types";

/** Upcoming = still-active bookings that haven't ended yet (soonest first); everything else is history. */
function split(all: Appointment[]) {
  const now = Date.now();
  const upcoming = all
    .filter((a) => (a.status === "Confirmed" || a.status === "Pending") && new Date(a.endsAt).getTime() > now)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  return { upcoming, past: all.filter((a) => !upcoming.includes(a)) };
}

export default async function StudentAppointmentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, all] = await Promise.all([getTranslations("Student.appointments"), serverApiGet<Appointment[]>(me.appointments)]);
  const { upcoming, past } = split(all);

  return (
    <div className="mx-auto max-w-5xl space-y-14">
      <DashPageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        actions={
          <ButtonLink href="/student/appointments/new" variant="gold" shine>
            <CalendarPlus className="h-4 w-4" aria-hidden />
            {t("book")}
          </ButtonLink>
        }
      />

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="flex items-baseline gap-3 font-display text-3xl font-medium text-night">
            {t("upcoming")} <span className="text-base italic text-gold-600">({String(upcoming.length).padStart(2, "0")})</span>
          </h2>
          <p className="flex items-center gap-2 text-sm text-ink-soft">
            <Info className="h-4 w-4 text-gold-500" aria-hidden />
            {t("cancelRule")}
          </p>
        </div>
        <div className="mt-6 space-y-4">
          {upcoming.length === 0 && <p className="rounded-2xl border border-dashed border-ivory-200 bg-white p-10 text-center font-display text-xl italic text-ink-soft">{t("noUpcoming")}</p>}
          {upcoming.map((a, i) => (
            <Reveal key={a.id} delay={i * 80}>
              <AppointmentCard a={a} />
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <h2 className="flex items-baseline gap-3 font-display text-3xl font-medium text-night">
          {t("past")} <span className="text-base italic text-gold-600">({String(past.length).padStart(2, "0")})</span>
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {past.length === 0 && <p className="text-ink-soft">{t("noPast")}</p>}
          {past.map((a) => (
            <AppointmentCard key={a.id} a={a} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
