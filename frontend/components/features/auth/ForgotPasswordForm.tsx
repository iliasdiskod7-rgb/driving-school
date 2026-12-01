"use client";
// Forgot password → POST /api/auth/forgot-password. Always shows the same confirmation (no account enumeration).
import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Loader2, Mail, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { Link } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { emailPattern } from "@/lib/forms";
import { forgotPassword } from "@/services/auth.service";
import { FormAlert } from "./FormAlert";

export function ForgotPasswordForm() {
  const t = useTranslations("Auth");
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [alert, setAlert] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAlert(null);
    if (!emailPattern.test(email.trim())) return setError(email.trim() ? t("errors.email") : t("errors.required"));
    setState("busy");
    try {
      await forgotPassword(email.trim(), locale);
      setState("sent");
    } catch (err) {
      setState("idle");
      setAlert(err instanceof ApiError && err.status === 429 ? t("errors.rateLimit") : t("errors.generic"));
    }
  }

  if (state === "sent") {
    return (
      <div className="text-center animate-[fade-in_400ms_ease-out]">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-night text-gold-300 ring-1 ring-gold-400/50">
          <MailCheck className="h-10 w-10 animate-bounce-soft" aria-hidden />
        </span>
        <h2 className="mt-8 font-display text-3xl font-medium text-night">{t("forgot.sentTitle")}</h2>
        <p className="mt-2 text-ink-muted">{t("forgot.sentText", { email: email.trim() })}</p>
        <Link href="/login" className="mt-8 inline-flex items-center gap-2 font-semibold text-night underline decoration-gold-400 decoration-1 underline-offset-4 transition-colors hover:text-gold-600">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {t("forgot.backToLogin")}
        </Link>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <FormAlert message={alert} />
      <TextField label="Email" type="email" autoComplete="email" autoFocus icon={<Mail className="h-5 w-5" />} value={email} onChange={(e) => { setEmail(e.target.value); setError(undefined); }} error={error} />
      <Button type="submit" variant="night" size="lg" disabled={state === "busy"} className="w-full">
        {state === "busy" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
        {state === "busy" ? t("forgot.submitting") : t("forgot.submit")}
      </Button>
      <p className="text-center">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-night underline decoration-gold-400 decoration-1 underline-offset-4 transition-colors hover:text-gold-600">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {t("forgot.backToLogin")}
        </Link>
      </p>
    </form>
  );
}
