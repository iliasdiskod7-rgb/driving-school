// Instructor area shell. Server-side guard: only signed-in users with role Instructor (verified by the API via /api/auth/me).
import { setRequestLocale } from "next-intl/server";
import { DashboardShell } from "@/components/layout/dashboard/DashboardShell";
import { requireRole } from "@/lib/auth/session";

export default async function InstructorLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireRole("Instructor", locale, "/instructor");
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
