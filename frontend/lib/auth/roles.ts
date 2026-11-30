// Roles (match backend UserRole) and each role's home area.
export type Role = "Admin" | "Instructor" | "Student";

export const roleHome: Record<Role, string> = {
  Admin: "/admin",
  Instructor: "/instructor",
  Student: "/student",
};

/** Area prefix → role allowed in it. */
export const areaRoles: Record<string, Role> = {
  "/admin": "Admin",
  "/instructor": "Instructor",
  "/student": "Student",
};

/** Only allow same-site relative paths as post-login redirects (blocks open redirects like //evil.com). */
export function safeNext(next: string | null | undefined): string | null {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return null;
  return next;
}
