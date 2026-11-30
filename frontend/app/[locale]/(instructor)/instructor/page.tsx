// Instructor area home: greeting + section cards.
import { setRequestLocale } from "next-intl/server";
import { AreaHome } from "@/components/layout/dashboard/AreaHome";
import { requireRole } from "@/lib/auth/session";

export default async function InstructorHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireRole("Instructor", locale, "/instructor");
  return <AreaHome user={user} />;
}
