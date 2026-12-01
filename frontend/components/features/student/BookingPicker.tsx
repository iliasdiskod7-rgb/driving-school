"use client";
// Booking flow: 21-day strip (Sundays closed) → free times for that day (GET /api/me/appointments/slots) → summary → book.
// Days are computed in the school's time zone; if a slot gets taken meanwhile the list reloads with a clear message.
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, CalendarCheck2, Check, Clock, Loader2, UserRound } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import { formatLongDate, formatTime, schoolToday } from "@/lib/utils/format";
import { bookAppointment, getSlots } from "@/services/student.service";
import type { Appointment, AvailableSlot } from "@/types";

const HORIZON = 21;

function days(): { iso: string; date: Date; closed: boolean }[] {
  const [y, m, d] = schoolToday().split("-").map(Number);
  return Array.from({ length: HORIZON + 1 }, (_, i) => {
    const date = new Date(Date.UTC(y, m - 1, d + i));
    return { iso: date.toISOString().slice(0, 10), date, closed: date.getUTCDay() === 0 };
  });
}

export function BookingPicker() {
  const t = useTranslations("Student.booking");
  const locale = useLocale();
  const loc = locale === "en" ? "en-GB" : "el-GR";
  const [strip] = useState(days);
  const firstOpen = strip.find((d) => !d.closed)!.iso;

  const [day, setDay] = useState(firstOpen);
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<AvailableSlot | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booked, setBooked] = useState<Appointment | null>(null);
  const latest = useRef(day);

  async function load(iso: string) {
    latest.current = iso;
    try {
      const s = await getSlots(iso);
      if (latest.current === iso) setSlots(s);
    } catch {
      if (latest.current === iso) setSlots([]);
    } finally {
      if (latest.current === iso) setLoading(false);
    }
  }

  // Initial load for the first open day (state is only updated when the response arrives).
  useEffect(() => {
    latest.current = firstOpen;
    getSlots(firstOpen)
      .then((s) => latest.current === firstOpen && setSlots(s))
      .catch(() => latest.current === firstOpen && setSlots([]))
      .finally(() => latest.current === firstOpen && setLoading(false));
  }, [firstOpen]);

  function pickDay(iso: string) {
    setDay(iso);
    setSelected(null);
    setError(null);
    setLoading(true);
    load(iso);
  }

  async function confirm() {
    if (!selected) return;
    setBusy(true);
    setError(null);
    try {
      setBooked(await bookAppointment(selected.startsAt, selected.instructorId));
    } catch (e) {
      setError(e instanceof ApiError && e.status === 409 ? t("errorTaken") : t("errorGeneric"));
      setSelected(null);
      setLoading(true);
      load(day);
    } finally {
      setBusy(false);
    }
  }

  if (booked) {
    return (
      <div className="rounded-[2rem] border border-ivory-200 bg-white p-12 text-center animate-[fade-in_500ms_ease-out]">
        <span className="relative mx-auto grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold-300" />
          <span className="relative grid h-24 w-24 place-items-center rounded-full bg-night text-gold-300 shadow-2xl ring-1 ring-gold-400/50">
            <Check className="h-10 w-10" strokeWidth={1.5} aria-hidden />
          </span>
        </span>
        <h2 className="mt-10 font-display text-4xl font-medium text-night">{t("successTitle")}</h2>
        <p className="mt-3 text-lg text-ink-muted">{t("successText", { date: formatLongDate(booked.startsAt, locale), time: formatTime(booked.startsAt, locale) })}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/student/appointments" variant="night" size="lg">
            {t("toAppointments")}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
          <Button variant="ghost" size="lg" onClick={() => { setBooked(null); pickDay(day); }}>
            {t("bookAnother")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 [&>*]:min-w-0">
      <div className="space-y-10 lg:col-span-8">
        {/* days */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{t("chooseDay")}</h2>
          <div className="-mx-1 mt-5 flex snap-x gap-3 overflow-x-auto px-1 pb-3 [scrollbar-width:thin]">
            {strip.map((d) => {
              const active = d.iso === day;
              return (
                <button
                  key={d.iso}
                  type="button"
                  disabled={d.closed}
                  onClick={() => pickDay(d.iso)}
                  aria-pressed={active}
                  className={cn(
                    "flex w-20 shrink-0 snap-start flex-col items-center rounded-2xl border py-4 transition-all duration-300",
                    d.closed && "cursor-not-allowed border-dashed border-ivory-200 opacity-50",
                    !d.closed && (active ? "border-night bg-night text-white shadow-xl shadow-night/20" : "border-ivory-200 bg-white text-night hover:-translate-y-0.5 hover:border-gold-400"),
                  )}
                >
                  <span className={cn("text-[10px] font-semibold uppercase tracking-[0.2em]", active ? "text-gold-300" : "text-ink-soft")}>
                    {new Intl.DateTimeFormat(loc, { weekday: "short", timeZone: "UTC" }).format(d.date)}
                  </span>
                  <span className="mt-1 font-display text-3xl leading-none">{d.date.getUTCDate()}</span>
                  <span className={cn("mt-1 text-[10px] uppercase tracking-[0.15em]", active ? "text-white/60" : "text-ink-soft")}>
                    {d.closed ? t("closed") : new Intl.DateTimeFormat(loc, { month: "short", timeZone: "UTC" }).format(d.date).replace(".", "")}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* times */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{t("chooseTime")}</h2>
          {error && (
            <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}
          {loading ? (
            <p className="mt-8 flex items-center gap-3 text-ink-muted">
              <Loader2 className="h-5 w-5 animate-spin text-gold-500" aria-hidden />
              {t("loading")}
            </p>
          ) : slots.length === 0 ? (
            <p className="mt-8 font-display text-xl italic text-ink-soft">{t("noSlots")}</p>
          ) : (
            <div key={day} className="mt-5 grid grid-cols-3 gap-3 animate-[fade-in_350ms_ease-out] sm:grid-cols-4 md:grid-cols-6">
              {slots.map((s) => {
                const active = selected?.startsAt === s.startsAt;
                return (
                  <button
                    key={s.startsAt}
                    type="button"
                    onClick={() => setSelected(s)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-xl border py-3 font-display text-xl transition-all duration-200",
                      active ? "border-gold-400 bg-gold-100 text-night shadow-md ring-2 ring-gold-400/40" : "border-ivory-200 bg-white text-night hover:border-gold-400",
                    )}
                  >
                    {formatTime(s.startsAt, locale)}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* summary */}
      <aside className="lg:col-span-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-night p-8 text-white lg:sticky lg:top-24">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-400/15 blur-3xl" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">{t("summary")}</h2>
          {selected ? (
            <div className="mt-6 space-y-5 animate-[fade-in_300ms_ease-out]">
              <p className="flex items-start gap-3">
                <CalendarCheck2 className="mt-1 h-5 w-5 shrink-0 text-gold-300" strokeWidth={1.6} aria-hidden />
                <span className="font-display text-2xl capitalize leading-snug">{formatLongDate(selected.startsAt, locale)}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gold-300" strokeWidth={1.6} aria-hidden />
                <span className="font-display text-2xl">
                  {formatTime(selected.startsAt, locale)}–{formatTime(selected.endsAt, locale)}
                </span>
              </p>
              <p className="flex items-center gap-3 text-white/75">
                <UserRound className="h-5 w-5 text-gold-300" strokeWidth={1.6} aria-hidden />
                {t("instructor")}: {selected.instructorName}
              </p>
              <Button variant="gold" size="lg" shine className="mt-4 w-full" onClick={confirm} disabled={busy}>
                {busy && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
                {busy ? t("booking") : t("confirm")}
              </Button>
            </div>
          ) : (
            <p className="mt-6 font-display text-xl italic text-white/50">{t("pickSlot")}</p>
          )}
          <p className="mt-8 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/45">{t("rules")}</p>
        </div>
      </aside>
    </div>
  );
}
