// Student profile (luxe): personal details + address, editable.
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DashPageHeader } from "@/components/features/student/DashPageHeader";
import { ProfileForm } from "@/components/features/student/ProfileForm";
import { serverApiGet } from "@/lib/api/server";
import { me } from "@/services/student.service";
import type { StudentProfile } from "@/types";

export default async function StudentProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, profile] = await Promise.all([getTranslations("Student.profile"), serverApiGet<StudentProfile>(me.profile)]);
  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <DashPageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <ProfileForm initial={profile} />
    </div>
  );
}
