// Localised 404: a car at a dead-end road sign, with a way back home.
import { useTranslations } from "next-intl";
import { Car } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("Errors");
  const common = useTranslations("Common");
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 text-center">
      <div aria-hidden className="absolute -left-32 top-10 h-96 w-96 animate-blob rounded-full bg-brand-200/60 blur-3xl" />
      <div className="relative">
        <p className="bg-gradient-to-br from-brand-500 to-brand-900 bg-clip-text text-[9rem] font-black leading-none text-transparent sm:text-[12rem]">404</p>
        <div aria-hidden className="relative mx-auto mt-2 h-10 w-72 overflow-hidden rounded-full bg-slate-700">
          <svg className="absolute inset-x-0 top-1/2 h-1 w-full -translate-y-1/2" preserveAspectRatio="none">
            <line x1="0" y1="2" x2="100%" y2="2" stroke="#fbbf24" strokeWidth={4} strokeDasharray="20 14" className="animate-road" />
          </svg>
          <Car className="absolute -top-0.5 left-1/2 h-9 w-9 -translate-x-1/2 animate-bounce-soft fill-brand-500 text-white" strokeWidth={1.5} />
        </div>
        <h1 className="mt-10 text-3xl font-extrabold text-ink">{t("notFoundTitle")}</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-muted">{t("notFoundText")}</p>
        <ButtonLink href="/" size="lg" shine className="mt-8">
          {common("backHome")}
        </ButtonLink>
      </div>
    </main>
  );
}
