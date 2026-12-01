// Student progress (luxe): enrollment banner, detailed theory/practical bars (done · booked · remaining), lesson timeline.
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { DashPageHeader } from "@/components/features/student/DashPageHeader";
import { LessonHistory } from "@/components/features/student/LessonHistory";
import { ProgressRing } from "@/components/features/student/ProgressRing";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { serverApiGet } from "@/lib/api/server";
import { licenseImageKey } from "@/lib/content/images";
import { formatDate } from "@/lib/utils/format";
import { me } from "@/services/student.service";
import type { StudentProgress } from "@/types";

function Bar({ label, done, booked = 0, total, t }: { label: string; done: number; booked?: number; total: number; t: (k: string, v?: Record<string, number>) => string }) {
  const pct = (n: number) => (total > 0 ? `${Math.min((n / total) * 100, 100)}%` : "0%");
  const remaining = Math.max(total - done - booked, 0);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-display text-2xl text-night">{label}</span>
        <span className="font-display text-lg text-night">
          {done}
          <span className="text-ink-soft">/{total}</span>
        </span>
      </div>
      <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-ivory-200">
        <div className="h-full bg-gradient-to-r from-gold-300 to-gold-500 animate-[grow_1.4s_ease-out_both]" style={{ width: pct(done) }} />
        {booked > 0 && <div className="h-full bg-gold-200/80" style={{ width: pct(booked) }} />}
      </div>
      <p className="mt-2 flex gap-4 text-xs uppercase tracking-[0.15em] text-ink-soft">
        {booked > 0 && <span>{t("progress.booked", { count: booked })}</span>}
        <span>{t("progress.remaining", { count: remaining })}</span>
      </p>
    </div>
  );
}

export default async function StudentProgressPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, data, current] = await Promise.all([getTranslations("Student"), serverApiGet<StudentProgress>(me.progress(locale)), getLocale()]);
  const e = data.enrollment;

  return (
    <div className="mx-auto max-w-6xl space-y-12">
      <DashPageHeader eyebrow={t("progress.eyebrow")} title={t("progress.title")} subtitle={t("progress.subtitle")} />

      {e && (
        <Reveal>
          <section className="grid overflow-hidden rounded-[2rem] border border-ivory-200 bg-white lg:grid-cols-12 [&>*]:min-w-0">
            <div className="relative min-h-56 bg-night lg:col-span-5">
              <SiteImage name={licenseImageKey(e.categorySlug)} sizes="(min-width: 1024px) 40vw, 100vw" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
              <div className="absolute bottom-6 left-8 text-white">
                <p className="font-display text-6xl text-gold-200">{e.categoryCode}</p>
                <p className="font-display text-xl">{e.categoryName.replace(/\s*\([^)]*\)$/, "")}</p>
              </div>
            </div>
            <div className="space-y-8 p-8 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap gap-x-10 gap-y-2 text-sm">
                <p>
                  <span className="block text-xs uppercase tracking-[0.2em] text-gold-600">{t("progress.package")}</span>
                  <span className="font-display text-xl text-night">{e.packageName}</span>
                </p>
                <p>
                  <span className="block text-xs uppercase tracking-[0.2em] text-gold-600">{t("progress.enrolled")}</span>
                  <span className="font-display text-xl text-night">{formatDate(e.enrolledAt, current)}</span>
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 sm:hidden">
                <ProgressRing done={e.theoryDone} total={e.theoryTotal} label={t("overview.theory")} sub={`${e.theoryDone}/${e.theoryTotal}`} size={112} />
                <ProgressRing done={e.practicalDone} total={e.practicalTotal} label={t("overview.practical")} sub={`${e.practicalDone}/${e.practicalTotal}`} size={112} />
              </div>
              <Bar label={t("overview.theory")} done={e.theoryDone} total={e.theoryTotal} t={t} />
              <Bar label={t("overview.practical")} done={e.practicalDone} booked={e.practicalBooked} total={e.practicalTotal} t={t} />
            </div>
          </section>
        </Reveal>
      )}

      <section>
        <h2 className="font-display text-3xl font-medium text-night">{t("progress.history")}</h2>
        <div className="mt-6">
          <LessonHistory lessons={data.lessons} />
        </div>
      </section>
    </div>
  );
}
