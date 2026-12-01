// TEMPORARY logo (gold steering-wheel mark + serif name). Replace with the school's real logo.
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const t = useTranslations("Common");
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={t("siteName")}>
      <span
        className={cn(
          "relative grid h-10 w-10 place-items-center rounded-full ring-1 transition-transform duration-700 group-hover:rotate-[60deg]",
          tone === "dark" ? "bg-night text-gold-300 ring-gold-400/40" : "bg-white/5 text-gold-300 ring-gold-300/50",
        )}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path d="M3.5 10.5h6.3M14.2 10.5h6.3M12 14.2V21" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={cn("block font-display text-xl font-medium tracking-tight", tone === "dark" ? "text-night" : "text-white")}>
          {t("siteName")}
        </span>
        <span className={cn("mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.28em]", tone === "dark" ? "text-gold-600" : "text-gold-300/80")}>
          {t("siteTagline")}
        </span>
      </span>
    </Link>
  );
}
