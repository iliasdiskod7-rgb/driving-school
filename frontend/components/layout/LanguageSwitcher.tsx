"use client";
// el/en toggle: keeps the current path and swaps the locale.
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

export function LanguageSwitcher({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t("language")} className={cn("inline-flex rounded-full p-1 text-xs font-bold transition-colors", tone === "dark" ? "bg-white/10 ring-1 ring-white/15" : "bg-slate-100", pending && "opacity-60", className)}>
      {routing.locales.map((l: Locale) => (
        <button
          key={l}
          type="button"
          aria-pressed={l === locale}
          onClick={() => startTransition(() => router.replace(pathname, { locale: l }))}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            l === locale
              ? tone === "dark" ? "bg-gold-300 text-night shadow-sm" : "bg-white text-night shadow-sm"
              : tone === "dark" ? "text-white/70 hover:text-white" : "text-ink-soft hover:text-ink",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
