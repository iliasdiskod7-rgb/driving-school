// Auth screens: form on the left, animated brand panel on the right (hidden on small screens).
import { getTranslations } from "next-intl/server";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { HeroIllustration } from "@/components/features/home/HeroIllustration";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";
import { Link } from "@/i18n/navigation";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("Auth");
  const points = t.raw("panelPoints") as string[];

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <LanguageSwitcher />
        </div>
        <main id="main" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          {children}
        </main>
        <Link href="/" className="group inline-flex items-center gap-2 self-start text-sm font-medium text-ink-muted hover:text-brand-700">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
          {t("backToSite")}
        </Link>
      </div>

      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 lg:flex lg:flex-col lg:justify-center lg:px-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 animate-blob rounded-full bg-accent-400/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-20 h-96 w-96 animate-blob rounded-full bg-brand-400/30 blur-3xl [animation-delay:-9s]" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.08)_1px,transparent_0)] [background-size:28px_28px]" />

        <div className="relative mx-auto w-full max-w-lg">
          <div className="animate-float rounded-[2rem] bg-white/10 p-2 shadow-2xl ring-1 ring-white/20 backdrop-blur">
            <HeroIllustration />
          </div>
          <h2 className="mt-12 text-3xl font-extrabold leading-tight text-white">{t("panelTitle")}</h2>
          <p className="mt-3 text-lg text-brand-100">{t("panelText")}</p>
          <ul className="mt-8 space-y-3">
            {points.map((p, i) => (
              <li key={p} className="flex items-center gap-3 text-brand-50 animate-[fade-in_600ms_ease-out_both]" style={{ animationDelay: `${300 + i * 150}ms` }}>
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-300" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
