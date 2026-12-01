"use client";
// Reset password with the emailed token → POST /api/auth/reset-password (revokes all sessions).
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { resetPassword } from "@/services/auth.service";
import { FormAlert } from "./FormAlert";
import { meetsPolicy, PasswordField } from "./PasswordField";

export function ResetPasswordForm({ email, token }: { email?: string; token?: string }) {
  const t = useTranslations("Auth");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [alert, setAlert] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "done" | "invalid">(email && token ? "idle" : "invalid");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAlert(null);
    const errs: typeof errors = {};
    if (!meetsPolicy(password)) errs.password = t("errors.weakPassword");
    if (confirm !== password) errs.confirm = t("errors.mismatch");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState("busy");
    try {
      await resetPassword({ email: email!, token: token!, newPassword: password });
      setState("done");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return setState("invalid");
      setState("idle");
      setAlert(err instanceof ApiError && err.status === 429 ? t("errors.rateLimit") : t("errors.generic"));
    }
  }

  if (state === "done") {
    return (
      <div className="text-center animate-[fade-in_400ms_ease-out]">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-night text-gold-300 ring-1 ring-gold-400/50 shadow-xl">
          <CheckCircle2 className="h-10 w-10" aria-hidden />
        </span>
        <h2 className="mt-8 font-display text-3xl font-medium text-night">{t("reset.doneTitle")}</h2>
        <p className="mt-2 text-ink-muted">{t("reset.doneText")}</p>
        <ButtonLink href="/login" variant="night" size="lg" className="mt-10">
          {t("login.submit")}
        </ButtonLink>
      </div>
    );
  }

  if (state === "invalid") {
    return (
      <div className="space-y-6">
        <FormAlert message={t("reset.invalidLink")} />
        <Link href="/forgot-password" className="font-semibold text-night underline decoration-gold-400 decoration-1 underline-offset-4 transition-colors hover:text-gold-600">
          {t("reset.requestNew")}
        </Link>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <FormAlert message={alert} />
      <PasswordField label={t("password")} autoComplete="new-password" autoFocus showStrength value={password} onChange={(e) => { setPassword(e.target.value); setErrors((s) => ({ ...s, password: undefined })); }} error={errors.password} />
      <PasswordField label={t("confirmPassword")} autoComplete="new-password" value={confirm} onChange={(e) => { setConfirm(e.target.value); setErrors((s) => ({ ...s, confirm: undefined })); }} error={errors.confirm} />
      <Button type="submit" variant="night" size="lg" disabled={state === "busy"} className="w-full">
        {state === "busy" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
        {state === "busy" ? t("reset.submitting") : t("reset.submit")}
      </Button>
    </form>
  );
}
