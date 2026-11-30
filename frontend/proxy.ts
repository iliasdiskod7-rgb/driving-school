// Next.js 16 proxy (runs before every page request):
// 1. Silent session renewal: access cookie missing/expiring but refresh cookie present →
//    POST /api/auth/refresh, then redirect to the same URL with the new cookies (one extra hop, only when needed).
// 2. Area guard (UX only; the API and server layouts enforce for real):
//    /student, /instructor, /admin need a session with the matching role; signed-in users skip /login & /register.
// 3. Locale routing via next-intl.
import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { ACCESS_COOKIE, REFRESH_COOKIE, decodeAccess, isExpired } from "./lib/auth/tokens";
import { areaRoles, roleHome, type Role } from "./lib/auth/roles";

const intl = createMiddleware(routing);
const api = process.env.API_INTERNAL_URL ?? "http://localhost:5080";

function splitLocale(pathname: string): { prefix: string; path: string } {
  const seg = pathname.split("/")[1];
  if ((routing.locales as readonly string[]).includes(seg) && seg !== routing.defaultLocale) {
    return { prefix: `/${seg}`, path: pathname.slice(seg.length + 1) || "/" };
  }
  return { prefix: "", path: pathname };
}

export default async function proxy(req: NextRequest) {
  const access = req.cookies.get(ACCESS_COOKIE)?.value;
  const refresh = req.cookies.get(REFRESH_COOKIE)?.value;

  if (isExpired(access) && refresh && req.method === "GET") {
    try {
      const r = await fetch(`${api}/api/auth/refresh`, {
        method: "POST",
        headers: {
          Cookie: `${REFRESH_COOKIE}=${refresh}`,
          "X-Forwarded-For": req.headers.get("x-forwarded-for") ?? "",
        },
        cache: "no-store",
      });
      // Success → new cookies; failure → the API answers with cookie deletions. Either way, retry the page once.
      const res = NextResponse.redirect(req.nextUrl, 307);
      for (const c of r.headers.getSetCookie()) res.headers.append("Set-Cookie", c);
      return res;
    } catch {
      /* API unreachable: fall through and let the page render (guards will handle it) */
    }
  }

  const { prefix, path } = splitLocale(req.nextUrl.pathname);
  const payload = isExpired(access) ? null : decodeAccess(access);
  const role = payload?.role as Role | undefined;
  const area = Object.keys(areaRoles).find((a) => path === a || path.startsWith(`${a}/`));

  if (area && !role) {
    const url = req.nextUrl.clone();
    url.pathname = `${prefix}/login`;
    url.search = `?next=${encodeURIComponent(path + req.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }
  if (area && role && areaRoles[area] !== role) {
    const url = req.nextUrl.clone();
    url.pathname = `${prefix}${roleHome[role] ?? "/"}`;
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (role && (path === "/login" || path === "/register")) {
    const url = req.nextUrl.clone();
    url.pathname = `${prefix}${roleHome[role] ?? "/"}`;
    url.search = "";
    return NextResponse.redirect(url);
  }

  return intl(req);
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
