// Admin area home: greeting + section cards.
import { setRequestLocale } from "next-intl/server";
import { AreaHome } from "@/components/layout/dashboard/AreaHome";
import { requireRole } from "@/lib/auth/session";

export default async function AdminHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireRole("Admin", locale, "/admin");
  return <AreaHome user={user} />;
}
