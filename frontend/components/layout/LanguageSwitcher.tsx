"use client";
// el/en toggle: keeps the current path and swaps the locale.
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t("language")} className={cn("inline-flex rounded-full bg-slate-100 p-1 text-xs font-bold", pending && "opacity-60", className)}>
      {routing.locales.map((l: Locale) => (
        <button
          key={l}
          type="button"
          aria-pressed={l === locale}
          onClick={() => startTransition(() => router.replace(pathname, { locale: l }))}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            l === locale ? "bg-white text-brand-700 shadow-sm" : "text-ink-soft hover:text-ink",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
