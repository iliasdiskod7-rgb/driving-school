// Student home (luxe): greeting banner, next lesson, progress rings, account balance, recent lessons, quick actions.
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, BookOpenCheck, CalendarPlus, Car, Clock, UserRound } from "lucide-react";
import { ProgressRing } from "@/components/features/student/ProgressRing";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { Link } from "@/i18n/navigation";
import { serverApiGet } from "@/lib/api/server";
import { licenseImageKey } from "@/lib/content/images";
import { formatDate, formatLongDate, formatPrice, formatTime } from "@/lib/utils/format";
import { me } from "@/services/student.service";
import type { StudentOverview } from "@/types";

export default async function StudentHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, o] = await Promise.all([getTranslations("Student"), serverApiGet<StudentOverview>(me.overview(locale))]);
  const e = o.enrollment;
  const next = o.nextAppointment;
  const paidPct = o.balance.total > 0 ? Math.round((o.balance.paid / o.balance.total) * 100) : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* greeting */}
      <Reveal>
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-night p-10 text-white sm:p-14">
          <div aria-hidden className="absolute inset-0 -z-10 opacity-60">
            <SiteImage name={e ? licenseImageKey(e.categorySlug) : "homeHero"} sizes="(min-width: 1024px) 70vw, 100vw" priority />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
          <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold-300/15" />
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
            <span className="h-px w-10 bg-gold-300/60" />
            {t("overview.eyebrow")}
          </p>
          <h1 className="mt-5 font-display text-4xl font-medium sm:text-6xl">{t("overview.greeting", { name: o.firstName })}</h1>
          <p className="mt-4 max-w-xl text-lg text-white/65">{t("overview.subtitle")}</p>
          {e && (
            <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-2 text-sm ring-1 ring-white/15 backdrop-blur">
              <span className="font-display text-xl text-gold-200">{e.categoryCode}</span>
              <span className="text-white/70">{e.packageName}</span>
            </p>
          )}
        </section>
      </Reveal>

      {!e && (
        <Reveal>
          <p className="rounded-2xl border border-dashed border-gold-400/50 bg-white p-8 text-center text-lg text-ink-muted">{t("overview.noEnrollment")}</p>
        </Reveal>
      )}

      <div className="grid gap-8 lg:grid-cols-12 [&>*]:min-w-0">
        {/* next lesson */}
        <Reveal className="lg:col-span-7">
          <section className="flex h-full flex-col rounded-[2rem] border border-ivory-200 bg-white p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{t("overview.nextLesson")}</h2>
              <span className="font-display text-sm italic text-ink-soft">{t("overview.upcomingCount", { count: o.upcomingCount })}</span>
            </div>
            {next ? (
              <div className="mt-6 flex-1">
                <p className="font-display text-4xl font-medium capitalize leading-tight text-night sm:text-5xl">{formatLongDate(next.startsAt, locale)}</p>
                <div className="mt-6 grid gap-4 border-t border-ivory-200 pt-6 sm:grid-cols-3">
                  <p className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gold-500" strokeWidth={1.6} aria-hidden />
                    <span className="font-display text-2xl text-night">{formatTime(next.startsAt, locale)}</span>
                  </p>
                  <p className="flex items-center gap-3 text-ink-muted">
                    <UserRound className="h-5 w-5 text-gold-500" strokeWidth={1.6} aria-hidden />
                    {next.instructorName}
                  </p>
                  {next.vehicleName && (
                    <p className="flex items-center gap-3 text-ink-muted">
                      <Car className="h-5 w-5 text-gold-500" strokeWidth={1.6} aria-hidden />
                      {next.vehicleName}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-6 flex-1 font-display text-2xl italic text-ink-soft">{t("overview.noUpcoming")}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/student/appointments/new" variant="night">
                <CalendarPlus className="h-4 w-4" aria-hidden />
                {t("overview.book")}
              </ButtonLink>
              <ButtonLink href="/student/appointments" variant="ghost">
                {t("overview.allAppointments")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
            </div>
          </section>
        </Reveal>

        {/* progress */}
        <Reveal delay={120} className="lg:col-span-5">
          <section className="flex h-full flex-col rounded-[2rem] border border-ivory-200 bg-white p-8 sm:p-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{t("overview.progressTitle")}</h2>
            {e ? (
              <div className="mt-8 grid flex-1 grid-cols-2 place-items-center gap-4">
                <ProgressRing done={e.theoryDone} total={e.theoryTotal} label={t("overview.theory")} sub={t("overview.lessonsOf", { done: e.theoryDone, total: e.theoryTotal })} size={132} />
                <ProgressRing done={e.practicalDone} total={e.practicalTotal} label={t("overview.practical")} sub={t("overview.lessonsOf", { done: e.practicalDone, total: e.practicalTotal })} size={132} />
              </div>
            ) : (
              <p className="mt-6 flex-1 text-ink-soft">—</p>
            )}
            <Link href="/student/progress" className="group mt-8 inline-flex items-center gap-2 self-start border-b border-night/20 pb-1 text-xs font-semibold uppercase tracking-[0.22em] text-night transition-colors hover:border-gold-500 hover:text-gold-600">
              {t("overview.viewProgress")}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </section>
        </Reveal>

        {/* balance */}
        <Reveal className="lg:col-span-5">
          <section className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-night p-8 text-white sm:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-400/15 blur-3xl" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">{t("overview.balanceTitle")}</h2>
            <p className="mt-6 font-display text-5xl font-medium text-gold-200">{formatPrice(o.balance.outstanding, locale)}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">{t("overview.outstanding")}</p>
            <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500 animate-[grow_1.4s_ease-out_both]" style={{ width: `${paidPct}%` }} />
            </div>
            <dl className="mt-5 grid flex-1 grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-white/50">{t("overview.paid")}</dt>
                <dd className="font-display text-xl">{formatPrice(o.balance.paid, locale)}</dd>
              </div>
              <div>
                <dt className="text-white/50">{t("overview.total")}</dt>
                <dd className="font-display text-xl">{formatPrice(o.balance.total, locale)}</dd>
              </div>
            </dl>
            <Link href="/student/payments" className="group mt-6 inline-flex items-center gap-2 self-start border-b border-white/25 pb-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/80 transition-colors hover:border-gold-300 hover:text-gold-300">
              {t("overview.viewPayments")}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </section>
        </Reveal>

        {/* recent lessons */}
        <Reveal delay={120} className="lg:col-span-7">
          <section className="h-full rounded-[2rem] border border-ivory-200 bg-white p-8 sm:p-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{t("overview.recentTitle")}</h2>
            <ul className="mt-6 divide-y divide-ivory-200">
              {o.recentLessons.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-4 py-4">
                  <span className="min-w-0">
                    <span className="block truncate font-display text-lg text-night">{l.topic ?? l.instructorNotes ?? t(`lessonType.${l.type}`)}</span>
                    <span className="block truncate text-sm text-ink-muted">{l.instructorName}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">{t(`lessonType.${l.type}`)}</span>
                    <span className="block text-xs text-ink-soft">{formatDate(l.startsAt, locale)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>

      {/* quick actions */}
      <div className="grid gap-5 sm:grid-cols-3 [&>*]:min-w-0">
        {[
          { href: "/student/appointments/new", Icon: CalendarPlus, label: t("overview.book") },
          { href: "/student/theory-tests", Icon: BookOpenCheck, label: t("overview.quickTests") },
          { href: "/student/profile", Icon: UserRound, label: t("overview.quickProfile") },
        ].map(({ href, Icon, label }, i) => (
          <Reveal key={href} delay={i * 80}>
            <Link href={href} className="group flex items-center justify-between gap-4 rounded-2xl border border-ivory-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-lg hover:shadow-night/5">
              <span className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full text-gold-600 ring-1 ring-gold-400/50 transition-colors group-hover:bg-night group-hover:text-gold-300">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="font-display text-lg text-night">{label}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-gold-500 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
