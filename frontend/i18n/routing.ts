// Locale routing: Greek is default and served WITHOUT a prefix (/), English under /en.
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["el", "en"],
  defaultLocale: "el",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
