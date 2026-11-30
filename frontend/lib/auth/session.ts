// Server-side session helpers for layouts/pages: current user (verified by the API) and role guards.
import { cookies } from "next/headers";
import { cache } from "react";
import { redirect } from "@/i18n/navigation";
import type { AuthUser } from "@/types/auth";
import { ACCESS_COOKIE } from "./tokens";
import { roleHome, type Role } from "./roles";

const api = process.env.API_INTERNAL_URL ?? "http://localhost:5080";

/** Current user via GET /api/auth/me (the API verifies the JWT). Cached per request. */
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  try {
    const res = await fetch(`${api}/api/auth/me`, { headers: { Cookie: `${ACCESS_COOKIE}=${token}` }, cache: "no-store" });
    return res.ok ? ((await res.json()) as AuthUser) : null;
  } catch {
    return null;
  }
});

/** Guard for role areas: not signed in → /login?next=…; wrong role → that user's own area. */
export async function requireRole(role: Role, locale: string, path: string): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) return redirect({ href: { pathname: "/login", query: { next: path } }, locale });
  if (user.role !== role) return redirect({ href: roleHome[user.role], locale });
  return user;
}
