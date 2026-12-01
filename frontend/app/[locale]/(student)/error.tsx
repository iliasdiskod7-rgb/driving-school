"use client";
// Error boundary for the student area (e.g. API unreachable).
import { useTranslations } from "next-intl";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function StudentError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Errors");
  return (
    <div className="mx-auto mt-16 max-w-lg rounded-[2rem] border border-ivory-200 bg-white p-12 text-center">
      <p className="font-display text-5xl text-gold-400" aria-hidden>
        ◆
      </p>
      <h1 className="mt-6 font-display text-3xl font-medium text-night">{t("errorTitle")}</h1>
      <p className="mt-3 text-ink-muted">{t("errorText")}</p>
      <Button variant="night" className="mt-8" onClick={reset}>
        <RefreshCw className="h-4 w-4" aria-hidden />
        {t("retry")}
      </Button>
    </div>
  );
}
