// Placeholder for dashboard sections not built yet.
import { useTranslations } from "next-intl";
import { Construction } from "lucide-react";

export function ComingSoon() {
  const t = useTranslations("Dashboard");
  return (
    <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center animate-[fade-in_400ms_ease-out]">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent-400/20 text-accent-600">
        <Construction className="h-8 w-8 animate-bounce-soft" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-bold text-ink">{t("comingSoon")}</h1>
      <p className="mt-2 text-ink-muted">{t("comingSoonText")}</p>
    </div>
  );
}
