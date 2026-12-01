// Locale-aware formatting helpers.
export function formatPrice(value: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en-IE" : "el-GR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "el-GR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

// Lesson times are always shown in the school's local time, whatever the device's time zone.
const SCHOOL_TZ = "Europe/Athens";
const loc = (locale: string) => (locale === "en" ? "en-GB" : "el-GR");

export function formatTime(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(loc(locale), { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: SCHOOL_TZ }).format(new Date(iso));
}

export function formatLongDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(loc(locale), { weekday: "long", day: "numeric", month: "long", timeZone: SCHOOL_TZ }).format(new Date(iso));
}

/** Day number, short month and weekday for calendar-style date badges. */
export function dateParts(iso: string, locale: string): { day: string; month: string; weekday: string } {
  const d = new Date(iso);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc(locale), { ...o, timeZone: SCHOOL_TZ }).format(d);
  return { day: f({ day: "numeric" }), month: f({ month: "short" }).replace(".", ""), weekday: f({ weekday: "short" }) };
}

/** Today's date in the school's time zone as YYYY-MM-DD. */
export function schoolToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: SCHOOL_TZ }).format(new Date());
}
