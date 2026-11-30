"use client";
// Error boundary for public pages (e.g. API unreachable): friendly message + retry.
import { useTranslations } from "next-intl";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Errors");
  const common = useTranslations("Common");
  return (
    <section className="grid min-h-[70vh] place-items-center px-4 pt-24 text-center">
      <div className="animate-[fade-in_400ms_ease-out]">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent-400/20 text-accent-600">
          <TriangleAlert className="h-10 w-10" aria-hidden />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold text-ink">{t("errorTitle")}</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-muted">{t("errorText")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={reset}>
            <RefreshCw className="h-5 w-5" aria-hidden />
            {t("retry")}
          </Button>
          <ButtonLink href="/" variant="outline" size="lg">
            {common("backHome")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
