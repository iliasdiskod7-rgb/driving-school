// Server-only helper: returns a public image path only if the file actually exists, so optional
// photo slots (e.g. team portraits) can fall back to a designed placeholder until the client supplies them.
import { existsSync } from "node:fs";
import path from "node:path";

export function optionalPublicImage(publicPath: string): string | null {
  return existsSync(path.join(process.cwd(), "public", publicPath)) ? publicPath : null;
}
