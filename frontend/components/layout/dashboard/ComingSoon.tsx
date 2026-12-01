// Placeholder for dashboard sections not built yet (luxe).
import { useTranslations } from "next-intl";

export function ComingSoon() {
  const t = useTranslations("Dashboard");
  return (
    <div className="mx-auto mt-10 max-w-lg rounded-[2rem] border border-dashed border-gold-400/50 bg-white p-14 text-center animate-[fade-in_400ms_ease-out]">
      <p className="font-display text-5xl text-gold-400" aria-hidden>
        ◆
      </p>
      <h1 className="mt-6 font-display text-3xl font-medium text-night">{t("comingSoon")}</h1>
      <p className="mt-3 text-ink-muted">{t("comingSoonText")}</p>
    </div>
  );
}
