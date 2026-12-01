"use client";
// Logged-in area shell (luxe): night sidebar with gold active marker (slides in on mobile), light top bar, ivory canvas.
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";
import type { AuthUser } from "@/types";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { Logo } from "../Logo";
import { UserMenu, useLogout } from "../UserMenu";
import { NavIcon } from "./NavIcon";
import { areaKey, navigation } from "./navigation";

export function DashboardShell({ user, children }: { user: AuthUser; children: React.ReactNode }) {
  const t = useTranslations("Dashboard");
  const account = useTranslations("Account");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const signOut = useLogout();
  const area = areaKey[user.role];

  return (
    <div className="min-h-screen bg-ivory">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto bg-night px-5 py-7 text-white transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div aria-hidden className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="relative flex items-center justify-between px-2">
          <Logo tone="light" />
          <button type="button" onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg text-white/70 hover:bg-white/10 lg:hidden" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="relative mt-10 flex items-center gap-3 px-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-gold-300">
          <span className="h-px w-6 bg-gold-300/60" />
          {account(`roles.${user.role}`)}
        </p>

        <nav className="relative mt-5 flex flex-1 flex-col gap-1">
          {navigation[user.role].map((item) => {
            const active = item.href === `/${area}` ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-300",
                  active ? "bg-white/[0.06] text-white" : "text-white/55 hover:bg-white/[0.03] hover:text-white",
                )}
              >
                <span aria-hidden className={cn("absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-gold-400 transition-transform duration-300", active ? "scale-y-100" : "scale-y-0")} />
                <NavIcon name={item.key} className={cn("h-5 w-5 transition-colors", active ? "text-gold-300" : "group-hover:text-gold-300")} strokeWidth={1.6} />
                {t(`${area}.nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="relative mt-8 space-y-1 border-t border-white/10 pt-5">
          <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition-colors hover:text-gold-300">
            <ExternalLink className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            {t("backToSite")}
          </Link>
          <button type="button" onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition-colors hover:text-gold-300">
            <LogOut className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            {account("logout")}
          </button>
        </div>
      </aside>
      {open && (
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-night/50 backdrop-blur-sm animate-[fade-in_200ms_ease-out] lg:hidden" />
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-ivory-200 bg-white/85 px-4 backdrop-blur-lg sm:px-8">
          <button type="button" onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg text-night hover:bg-ivory lg:hidden" aria-label="Menu">
            <Menu className="h-6 w-6" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <LanguageSwitcher />
            <UserMenu user={user} />
          </div>
        </header>
        <main id="main" className="px-4 py-8 sm:px-8 lg:py-12">
          {children}
        </main>
      </div>
    </div>
  );
}
