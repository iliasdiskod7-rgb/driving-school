// TEMPORARY logo (steering-wheel mark + name). Replace with the school's real logo.
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const t = useTranslations("Common");
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={t("siteName")}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 shadow-md shadow-brand-700/30 transition-transform duration-500 group-hover:rotate-[20deg]">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path d="M3.5 10.5h6.3M14.2 10.5h6.3M12 14.2V21" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={cn("block text-lg font-extrabold tracking-tight", tone === "dark" ? "text-ink" : "text-white")}>
          {t("siteName")}
        </span>
        <span className={cn("block text-[11px] font-medium uppercase tracking-[0.18em]", tone === "dark" ? "text-ink-soft" : "text-brand-200")}>
          {t("siteTagline")}
        </span>
      </span>
    </Link>
  );
}
