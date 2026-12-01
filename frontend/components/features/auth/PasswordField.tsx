"use client";
// Password input with show/hide toggle and an optional strength meter.
import { useId, useState, type ComponentProps } from "react";
import { useTranslations } from "next-intl";
import { AlertCircle, Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "@/lib/utils/cn";

/** 0–4 score: length ≥8, upper, lower, digit, (bonus) symbol or ≥12 chars. */
export function passwordScore(p: string): number {
  if (!p) return 0;
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 12) s++;
  return s;
}

export function meetsPolicy(p: string): boolean {
  return p.length >= 8 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p);
}

export function PasswordField({
  label,
  error,
  showStrength = false,
  value,
  ...props
}: { label: string; error?: string; showStrength?: boolean; value: string } & Omit<ComponentProps<"input">, "type" | "value">) {
  const t = useTranslations("Auth");
  const id = useId();
  const [visible, setVisible] = useState(false);
  const score = passwordScore(value);
  const levels = [t("strength.weak"), t("strength.weak"), t("strength.fair"), t("strength.good"), t("strength.strong")];
  const colors = ["bg-rose-400", "bg-rose-400", "bg-gold-300", "bg-gold-500", "bg-emerald-500"];

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-night">
        {label}
      </label>
      <div className="relative">
        <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-500" aria-hidden />
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : showStrength ? `${id}-rules` : undefined}
          className={cn(
            "block w-full rounded-xl border bg-white py-3 pl-11 pr-12 text-ink shadow-sm transition-all duration-200 focus:outline-none focus:ring-4",
            error ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15" : "border-ivory-200 hover:border-gold-300 focus:border-gold-500 focus:ring-gold-400/15",
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t("hidePassword") : t("showPassword")}
          className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-slate-100 hover:text-ink"
        >
          {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>

      {showStrength && (
        <div className="mt-2.5" aria-live="polite">
          <div className="flex gap-1.5" aria-hidden>
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                <span className={cn("block h-full rounded-full transition-all duration-500", score >= i ? `w-full ${colors[score]}` : "w-0")} />
              </span>
            ))}
          </div>
          <p id={`${id}-rules`} className="mt-1.5 flex justify-between gap-3 text-xs text-ink-soft">
            <span>{t("strength.rules")}</span>
            {value && <span className="shrink-0 font-semibold text-ink-muted">{levels[score]}</span>}
          </p>
        </div>
      )}

      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-600 animate-[fade-in_200ms_ease-out]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}
