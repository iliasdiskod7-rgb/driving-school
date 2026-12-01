// A booking as a calendar-style card: day badge, time, instructor, vehicle, status, cancel (when allowed).
import { useLocale, useTranslations } from "next-intl";
import { Car, Clock, Lock } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { dateParts, formatLongDate, formatTime } from "@/lib/utils/format";
import type { Appointment } from "@/types";
import { CancelAppointmentButton } from "./CancelAppointmentButton";

const statusTone: Record<string, string> = {
  Confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Pending: "bg-gold-100 text-gold-600 ring-gold-200",
  Completed: "bg-ivory text-ink-muted ring-ivory-200",
  Cancelled: "bg-rose-50 text-rose-600 ring-rose-200",
  NoShow: "bg-rose-50 text-rose-600 ring-rose-200",
};

export function AppointmentCard({ a, compact = false }: { a: Appointment; compact?: boolean }) {
  const t = useTranslations("Student.appointments");
  const locale = useLocale();
  const d = dateParts(a.startsAt, locale);
  const upcoming = a.status === "Confirmed" || a.status === "Pending";

  return (
    <article className={cn("flex items-center gap-5 rounded-2xl border bg-white transition-all duration-300", compact ? "border-ivory-200 p-4" : "border-ivory-200 p-5 hover:border-gold-300 hover:shadow-lg hover:shadow-night/5 sm:p-6")}>
      <div className={cn("grid shrink-0 place-items-center rounded-xl text-center", upcoming ? "bg-night text-white" : "bg-ivory text-night", compact ? "h-16 w-16" : "h-20 w-20")}>
        <span>
          <span className={cn("block text-[10px] font-semibold uppercase tracking-[0.2em]", upcoming ? "text-gold-300" : "text-ink-soft")}>{d.weekday}</span>
          <span className={cn("block font-display leading-none", compact ? "text-2xl" : "text-3xl")}>{d.day}</span>
          <span className={cn("block text-[10px] uppercase tracking-[0.15em]", upcoming ? "text-white/60" : "text-ink-soft")}>{d.month}</span>
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-display text-2xl text-night">
            <Clock className="h-4 w-4 text-gold-500" aria-hidden />
            {formatTime(a.startsAt, locale)}–{formatTime(a.endsAt, locale)}
          </span>
          <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1", statusTone[a.status])}>{t(`status.${a.status}`)}</span>
        </p>
        <p className="mt-1 truncate text-sm text-ink-muted">
          {t("with", { name: a.instructorName })}
          {a.vehicleName && (
            <span className="ml-3 inline-flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5 text-gold-500" aria-hidden />
              {a.vehicleName}
            </span>
          )}
        </p>
        {a.cancellationReason && <p className="mt-1 truncate font-display text-sm italic text-ink-soft">“{a.cancellationReason}”</p>}
      </div>
      {!compact && upcoming && (
        <div className="shrink-0 text-right">
          {a.canCancel ? (
            <CancelAppointmentButton id={a.id} dateLabel={`${formatLongDate(a.startsAt, locale)}, ${formatTime(a.startsAt, locale)}`} />
          ) : (
            <span title={t("cancelLocked")} className="inline-flex items-center gap-1.5 text-[11px] text-ink-soft">
              <Lock className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden max-w-36 sm:inline">{t("cancelLocked")}</span>
            </span>
          )}
        </div>
      )}
    </article>
  );
}
