// Cookie names and unverified JWT payload decoding.
// Decoding is ONLY for routing decisions in proxy.ts (e.g. "is it expired?", "which area?").
// Real verification happens in the API on every request.
export const ACCESS_COOKIE = "ds_access";
export const REFRESH_COOKIE = "ds_refresh";

export interface AccessPayload {
  sub: string;
  role: string;
  exp: number;
}

export function decodeAccess(token: string | undefined): AccessPayload | null {
  if (!token) return null;
  try {
    const part = token.split(".")[1];
    const json = atob(part.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(part.length / 4) * 4, "="));
    return JSON.parse(json) as AccessPayload;
  } catch {
    return null;
  }
}

/** True if the token is missing, unreadable or expires within `skewSeconds`. */
export function isExpired(token: string | undefined, skewSeconds = 30): boolean {
  const p = decodeAccess(token);
  return !p || p.exp * 1000 <= Date.now() + skewSeconds * 1000;
}
