// Catch-all for unknown URLs inside a locale → renders the localised luxe 404 (app/[locale]/not-found.tsx)
// instead of Next.js's plain default page.
import { notFound } from "next/navigation";

export default function CatchAll() {
  notFound();
}
