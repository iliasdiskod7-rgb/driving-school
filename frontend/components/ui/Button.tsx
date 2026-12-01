// Button styles + a locale-aware link styled as a button (ButtonLink).
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "accent" | "outline" | "ghost" | "light" | "gold" | "outlineLight" | "night";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white shadow-lg shadow-brand-700/25 hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-xl hover:shadow-brand-700/30",
  accent: "bg-accent-400 text-ink shadow-lg shadow-accent-500/30 hover:-translate-y-0.5 hover:bg-accent-300 hover:shadow-xl",
  outline: "border border-slate-300 bg-white/70 text-ink backdrop-blur hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-700",
  ghost: "text-ink hover:bg-slate-100",
  light: "bg-white text-brand-800 shadow-lg hover:-translate-y-0.5 hover:shadow-xl",
  gold: "bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-night shadow-lg shadow-gold-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold-500/35",
  night: "bg-night text-white shadow-lg shadow-night/20 hover:-translate-y-0.5 hover:bg-night-800 hover:shadow-xl",
  outlineLight: "border border-white/25 text-white backdrop-blur hover:-translate-y-0.5 hover:border-gold-300/70 hover:bg-white/5",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Moving highlight that sweeps across primary/accent buttons. */
export function ButtonShine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent"
    />
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size; shine?: boolean };

export function Button({ variant, size, className, shine, children, ...props }: ButtonProps) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      {shine && <ButtonShine />}
      {children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size; shine?: boolean };

export function ButtonLink({ variant, size, className, shine, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {shine && <ButtonShine />}
      {children}
    </Link>
  );
}
