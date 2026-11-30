// Welcome page for a role area: greeting banner + cards for each section.
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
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
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-8 text-white shadow-xl shadow-brand-900/20 sm:p-10">
          <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 animate-blob rounded-full bg-accent-400/25 blur-3xl" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5">
            <svg className="h-1.5 w-full" preserveAspectRatio="none">
              <line x1="0" y1="3" x2="100%" y2="3" stroke="#fbbf24" strokeWidth={4} strokeDasharray="28 22" className="animate-road" />
            </svg>
          </div>
          <h1 className="relative text-3xl font-extrabold sm:text-4xl">{t("greeting", { name: user.firstName })}</h1>
          <p className="relative mt-3 max-w-2xl text-lg text-brand-100">{t(`${area}.subtitle`)}</p>
        </section>
      </Reveal>

      {sections.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((s, i) => (
            <Reveal key={s.href} delay={i * 70}>
              <Link href={s.href} className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                  <NavIcon name={s.key} className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between font-bold text-ink">
                    {t(`${area}.nav.${s.key}`)}
                    <ArrowRight className="h-4 w-4 -translate-x-1 text-brand-600 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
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
