// Book a practical lesson (luxe): shows how many lessons are left, then the day/time picker.
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingPicker } from "@/components/features/student/BookingPicker";
import { DashPageHeader } from "@/components/features/student/DashPageHeader";
import { serverApiGet } from "@/lib/api/server";
import { me } from "@/services/student.service";
import type { StudentOverview } from "@/types";

export default async function BookLessonPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, o] = await Promise.all([getTranslations("Student.booking"), serverApiGet<StudentOverview>(me.overview(locale))]);
  const e = o.enrollment;
  const remaining = e ? Math.max(e.practicalTotal - e.practicalDone - e.practicalBooked, 0) : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <DashPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      {remaining > 0 ? (
        <>
          <p className="font-display text-lg italic text-ink-muted">{t("remaining", { count: remaining })}</p>
          <BookingPicker />
        </>
      ) : (
        <p className="rounded-[2rem] border border-dashed border-gold-400/50 bg-white p-12 text-center font-display text-2xl italic text-ink-muted">{t("noneLeft")}</p>
      )}
    </div>
  );
}
