// Auth screens (luxe): form on the left (white), night photo panel on the right with serif message and gold checks.
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";
import { SiteImage } from "@/components/ui/SiteImage";
import { Link } from "@/i18n/navigation";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const [t, common] = await Promise.all([getTranslations("Auth"), getTranslations("Common")]);
  const points = t.raw("panelPoints") as string[];

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="relative flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <LanguageSwitcher />
        </div>
        <main id="main" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-14">
          {children}
        </main>
        <Link href="/" className="group inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.22em] text-ink-muted transition-colors hover:text-gold-600">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
          {t("backToSite")}
        </Link>
      </div>

      <aside className="relative isolate hidden overflow-hidden bg-night text-white lg:flex lg:flex-col lg:justify-end lg:p-16">
        <div aria-hidden className="absolute inset-0 -z-10 animate-slow-zoom">
          <SiteImage name="homeHero" sizes="50vw" priority className="object-[60%_center]" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/20" />
        <div aria-hidden className="pointer-events-none absolute inset-5 rounded-[1.75rem] border border-gold-300/20" />

        <div className="relative max-w-lg">
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
            <span className="h-px w-12 bg-gold-300/60" />
            {common("siteName")} · {common("siteTagline")}
          </p>
          <h2 className="mt-6 font-display text-4xl font-medium leading-[1.15] xl:text-5xl">{t("panelTitle")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/65">{t("panelText")}</p>
          <ul className="mt-10 border-t border-white/10">
            {points.map((p, i) => (
              <li
                key={p}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-white/80 animate-[fade-in_700ms_ease-out_both]"
                style={{ animationDelay: `${300 + i * 150}ms` }}
              >
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
