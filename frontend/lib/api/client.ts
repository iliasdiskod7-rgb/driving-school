// Minimal fetch wrapper for the ASP.NET Core API.
// - Server components call API_INTERNAL_URL directly (e.g. http://api:8080 inside Docker).
// - The browser calls same-origin /api/* (proxied by Next), so the httpOnly auth cookies flow automatically.
// - Browser requests that get 401 try one silent POST /api/auth/refresh and retry once.
// Errors surface as ApiError with ProblemDetails field errors.
import type { ProblemDetails } from "@/types/common";

const serverBase = process.env.API_INTERNAL_URL ?? "http://localhost:5080";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly problem?: ProblemDetails,
  ) {
    super(problem?.title ?? `API request failed with status ${status}`);
  }

  /** Field errors keyed by camelCase property name (from ValidationProblemDetails). */
  get fieldErrors(): Record<string, string[]> {
    return this.problem?.errors ?? {};
  }
}

const isBrowser = () => typeof window !== "undefined";

function baseUrl() {
  return isBrowser() ? "" : serverBase;
}

let refreshing: Promise<boolean> | null = null;

/** One shared refresh at a time (parallel 401s wait for the same call). */
function refreshSession(): Promise<boolean> {
  refreshing ??= fetch("/api/auth/refresh", { method: "POST" })
    .then((r) => r.ok)
    .catch(() => false)
    .finally(() => setTimeout(() => (refreshing = null), 0));
  return refreshing;
}

async function send(path: string, init: RequestInit): Promise<Response> {
  const res = await fetch(baseUrl() + path, init);
  if (res.status === 401 && isBrowser() && !path.startsWith("/api/auth/") && (await refreshSession())) {
    return fetch(baseUrl() + path, init);
  }
  return res;
}

async function parse<T>(res: Response): Promise<T> {
  if (res.ok) {
    return res.status === 204 || res.status === 202 || res.headers.get("content-length") === "0"
      ? (undefined as T)
      : ((await res.json()) as T);
  }
  let problem: ProblemDetails | undefined;
  try {
    problem = (await res.json()) as ProblemDetails;
  } catch {
    /* non-JSON error body */
  }
  throw new ApiError(res.status, problem);
}

/** GET (server or client). Not cached: content is edited from the admin panel and must show immediately. */
export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await send(path, { ...init, cache: "no-store", headers: { Accept: "application/json", ...init?.headers } });
  return parse<T>(res);
}

/** Like apiGet but returns null on 404 (for detail pages → notFound()). */
export async function apiGetOrNull<T>(path: string): Promise<T | null> {
  try {
    return await apiGet<T>(path);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function apiPut<T = void>(path: string, body: unknown): Promise<T> {
  const res = await send(path, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  return parse<T>(res);
}

export async function apiPost<T = void>(path: string, body: unknown): Promise<T> {
  const res = await send(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  return parse<T>(res);
}
