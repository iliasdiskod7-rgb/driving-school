"use client";
// Public header: transparent over the hero (light text over the dark home hero), turns solid/blurred after scrolling.
// Mobile slide-down menu.
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";
import type { AuthUser } from "@/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { UserMenu } from "./UserMenu";
import { Logo } from "./Logo";

const nav = [
  { href: "/licenses", key: "licenses" },
  { href: "/pricing", key: "pricing" },
  { href: "/about", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

export function Header({ user }: { user: AuthUser | null }) {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every public page opens with a dark hero, so the header uses light text until the user scrolls.
  const dark = !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-white/85 shadow-[0_1px_0_0_rgb(15_23_42/0.06)] backdrop-blur-lg" : "bg-transparent",
      )}
    >
      <Container className={cn("flex items-center justify-between transition-all duration-300", scrolled ? "h-16" : "h-20")}>
        <Logo tone={dark ? "light" : "dark"} />

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  dark
                    ? active ? "text-gold-300" : "text-white/75 hover:text-white"
                    : active ? "text-night" : "text-ink-muted hover:text-night",
                  "after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
                  dark ? "after:bg-gold-300" : "after:bg-gold-500",
                  active && "after:scale-x-100",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher tone={dark ? "dark" : "light"} />
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Link href="/login" className={cn("text-sm font-semibold transition-colors", dark ? "text-white/80 hover:text-gold-300" : "text-ink-muted hover:text-gold-600")}>
                {t("login")}
              </Link>
              <ButtonLink href="/pre-registration" variant={dark ? "gold" : "night"} shine>
                {t("preRegistration")}
              </ButtonLink>
            </>
          )}
        </div>

        <button
          type="button"
          className={cn("grid h-10 w-10 place-items-center rounded-full transition-colors lg:hidden", dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-slate-100")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "grid overflow-hidden transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <Container className="flex flex-col gap-1 pb-6 pt-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-lg text-night hover:bg-ivory"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <LanguageSwitcher />
              {user ? (
                <UserMenu user={user} />
              ) : (
                <div className="flex items-center gap-3">
                  <Link href="/login" onClick={() => setOpen(false)} className="text-sm font-semibold text-ink-muted">
                    {t("login")}
                  </Link>
                  <ButtonLink href="/pre-registration" variant="night" onClick={() => setOpen(false)}>
                    {t("preRegistration")}
                  </ButtonLink>
                </div>
              )}
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
