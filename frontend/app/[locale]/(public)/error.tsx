"use client";
// Error boundary for public pages (e.g. API unreachable), luxe: night band with gold accents, retry + home.
import { useTranslations } from "next-intl";
import { RefreshCw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { NightRoad } from "@/components/ui/NightRoad";

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Errors");
  const common = useTranslations("Common");
  return (
    <section className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-night px-4 pt-24 text-center text-white">
      <NightRoad className="absolute inset-0 -z-10 h-full w-full opacity-60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/90 via-night/60 to-night" />
      <div className="animate-[fade-in_500ms_ease-out]">
        <p className="font-display text-7xl text-gold-300" aria-hidden>
          ◆
        </p>
        <h1 className="mt-8 font-display text-4xl font-medium sm:text-5xl">{t("errorTitle")}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/60">{t("errorText")}</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button variant="gold" size="lg" onClick={reset}>
            <RefreshCw className="h-5 w-5" aria-hidden />
            {t("retry")}
          </Button>
          <ButtonLink href="/" variant="outlineLight" size="lg">
            {common("backHome")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
