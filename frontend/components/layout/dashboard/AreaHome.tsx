// Welcome page for the instructor/admin areas (luxe): night photo banner + section cards.
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { Link } from "@/i18n/navigation";
import type { AuthUser } from "@/types";
import { NavIcon } from "./NavIcon";
import { areaKey, navigation } from "./navigation";

export async function AreaHome({ user }: { user: AuthUser }) {
  const t = await getTranslations("Dashboard");
  const area = areaKey[user.role];
  const sections = navigation[user.role].filter((i) => i.key !== "home");

  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-night p-10 text-white sm:p-14">
          <div aria-hidden className="absolute inset-0 -z-10 opacity-50">
            <SiteImage name="homeHero" sizes="(min-width: 1024px) 70vw, 100vw" className="object-[70%_center]" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
          <h1 className="font-display text-4xl font-medium sm:text-5xl">{t("greeting", { name: user.firstName })}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/65">{t(`${area}.subtitle`)}</p>
        </section>
      </Reveal>

      {sections.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((s, i) => (
            <Reveal key={s.href} delay={i * 60}>
              <Link href={s.href} className="group flex h-full items-start gap-5 rounded-2xl border border-ivory-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl hover:shadow-night/5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-gold-600 ring-1 ring-gold-400/50 transition-all group-hover:bg-night group-hover:text-gold-300">
                  <NavIcon name={s.key} className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between font-display text-xl text-night">
                    {t(`${area}.nav.${s.key}`)}
                    <ArrowUpRight className="h-4 w-4 text-gold-500 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </span>
                  <span className="mt-1 block text-sm text-ink-muted">{t(`descriptions.${s.key}`)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
