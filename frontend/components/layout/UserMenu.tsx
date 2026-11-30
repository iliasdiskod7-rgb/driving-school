"use client";
// Signed-in avatar button with a dropdown: role, link to own area, sign out.
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { roleHome } from "@/lib/auth/roles";
import { cn } from "@/lib/utils/cn";
import { logout } from "@/services/auth.service";
import type { AuthUser } from "@/types";

export function useLogout() {
  const router = useRouter();
  return async () => {
    try {
      await logout();
    } finally {
      router.replace("/");
      router.refresh();
    }
  };
}

export function UserMenu({ user, align = "right" }: { user: AuthUser; align?: "right" | "left" }) {
  const t = useTranslations("Account");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const signOut = useLogout();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("menu")}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm transition-all hover:border-brand-300 hover:shadow-md"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-xs font-bold text-white">{initials}</span>
        <span className="max-w-28 truncate text-sm font-semibold text-ink">{user.firstName}</span>
        <ChevronDown className={cn("h-4 w-4 text-ink-soft transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      <div
        role="menu"
        className={cn(
          "absolute top-full z-50 mt-2 w-64 origin-top overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl transition-all duration-200",
          align === "right" ? "right-0" : "left-0",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        <div className="border-b border-slate-100 px-4 py-3">
          <p className="truncate font-semibold text-ink">
            {user.firstName} {user.lastName}
          </p>
          <p className="truncate text-sm text-ink-soft">{user.email}</p>
          <span className="mt-2 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">{t(`roles.${user.role}`)}</span>
        </div>
        <Link role="menuitem" href={roleHome[user.role]} onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-ink hover:bg-slate-50">
          <LayoutDashboard className="h-4 w-4 text-brand-600" aria-hidden />
          {t("myAccount")}
        </Link>
        <button role="menuitem" type="button" onClick={signOut} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-rose-600 hover:bg-rose-50">
          <LogOut className="h-4 w-4" aria-hidden />
          {t("logout")}
        </button>
      </div>
    </div>
  );
}
