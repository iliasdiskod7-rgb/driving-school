"use client";
// Logged-in area shell: sidebar (role-specific nav, slides in on mobile), top bar with language + user menu.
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
    <div className="min-h-screen bg-slate-50">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-8 overflow-y-auto bg-gradient-to-b from-brand-900 to-brand-950 px-4 py-6 transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-2">
          <Logo tone="light" />
          <button type="button" onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg text-brand-100 hover:bg-white/10 lg:hidden" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <span className="mx-2 w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300">{account(`roles.${user.role}`)}</span>

        <nav className="flex flex-1 flex-col gap-1">
          {navigation[user.role].map((item) => {
            const active = item.href === `/${area}` ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  active ? "bg-white/15 text-white" : "text-brand-100 hover:bg-white/10 hover:text-white",
                )}
              >
                <NavIcon name={item.key} className={cn("h-5 w-5 transition-transform group-hover:scale-110", active && "text-accent-300")} />
                {t(`${area}.nav.${item.key}`)}
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-300" />}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-white/10 pt-4">
          <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-brand-200 hover:bg-white/10 hover:text-white">
            <ExternalLink className="h-5 w-5" aria-hidden />
            {t("backToSite")}
          </Link>
          <button type="button" onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-brand-200 hover:bg-white/10 hover:text-white">
            <LogOut className="h-5 w-5" aria-hidden />
            {account("logout")}
          </button>
        </div>
      </aside>
      {open && (
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm animate-[fade-in_200ms_ease-out] lg:hidden" />
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-lg sm:px-8">
          <button type="button" onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-slate-100 lg:hidden" aria-label="Menu">
            <Menu className="h-6 w-6" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <LanguageSwitcher />
            <UserMenu user={user} />
          </div>
        </header>
        <main id="main" className="px-4 py-8 sm:px-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
