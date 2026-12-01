// Server-side API calls on behalf of the signed-in user: forwards the httpOnly access cookie to the API.
// Used by server components in the student/instructor/admin areas.
import { cookies } from "next/headers";
import { ACCESS_COOKIE } from "@/lib/auth/tokens";
import { ApiError } from "./client";
import type { ProblemDetails } from "@/types/common";

const api = process.env.API_INTERNAL_URL ?? "http://localhost:5080";

export async function serverApiGet<T>(path: string): Promise<T> {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  const res = await fetch(api + path, {
    headers: { Accept: "application/json", ...(token ? { Cookie: `${ACCESS_COOKIE}=${token}` } : {}) },
    cache: "no-store",
  });
  if (!res.ok) {
    let problem: ProblemDetails | undefined;
    try {
      problem = (await res.json()) as ProblemDetails;
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, problem);
  }
  return (await res.json()) as T;
}
