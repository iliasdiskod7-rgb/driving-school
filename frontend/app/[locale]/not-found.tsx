// Localised 404 (luxe): night scene with light trails, gold serif "404", way back home.
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { NightRoad } from "@/components/ui/NightRoad";

export default function NotFound() {
  const t = useTranslations("Errors");
  const common = useTranslations("Common");
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-night px-4 text-white">
      <NightRoad className="absolute inset-0 -z-10 h-full w-full opacity-70" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/90 via-night/60 to-night" />
      <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[2rem] border border-gold-300/15" />

      <div className="mx-auto w-full max-w-7xl py-8 sm:px-6">
        <Logo tone="light" />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center pb-24 text-center">
        <p className="bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 bg-clip-text font-display text-[9rem] font-medium leading-none text-transparent sm:text-[13rem]">404</p>
        <p className="mt-2 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
          <span className="h-px w-10 bg-gold-300/60" />
          {common("siteTagline")}
          <span className="h-px w-10 bg-gold-300/60" />
        </p>
        <h1 className="mt-8 font-display text-4xl font-medium sm:text-5xl">{t("notFoundTitle")}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/60">{t("notFoundText")}</p>
        <ButtonLink href="/" variant="gold" size="lg" shine className="mt-12">
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden />
          {common("backHome")}
        </ButtonLink>
      </div>
    </main>
  );
}
