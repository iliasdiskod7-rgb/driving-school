"use client";
// Login → POST /api/auth/login (sets httpOnly cookies) → go to ?next or the role's home area.
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { Link, useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { roleHome, safeNext } from "@/lib/auth/roles";
import { emailPattern } from "@/lib/forms";
import { login } from "@/services/auth.service";
import { FormAlert } from "./FormAlert";
import { PasswordField } from "./PasswordField";

export function LoginForm({ next }: { next?: string }) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [alert, setAlert] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAlert(null);
    const errs: typeof errors = {};
    if (!email.trim()) errs.email = t("errors.required");
    else if (!emailPattern.test(email.trim())) errs.email = t("errors.email");
    if (!password) errs.password = t("errors.required");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const user = await login({ email: email.trim(), password });
      router.replace(safeNext(next) ?? roleHome[user.role]);
      router.refresh();
    } catch (err) {
      setBusy(false);
      if (err instanceof ApiError && (err.status === 401 || err.status === 400)) setAlert(t("login.invalid"));
      else if (err instanceof ApiError && err.status === 429) setAlert(t("errors.rateLimit"));
      else setAlert(t("errors.generic"));
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <FormAlert message={alert} />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        autoFocus
        icon={<Mail className="h-5 w-5" />}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setErrors((s) => ({ ...s, email: undefined }));
        }}
        error={errors.email}
      />
      <div>
        <PasswordField
          label={t("password")}
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((s) => ({ ...s, password: undefined }));
          }}
          error={errors.password}
        />
        <div className="mt-2 text-right">
          <Link href="/forgot-password" className="text-sm font-semibold text-gold-600 transition-colors hover:text-night">
            {t("login.forgot")}
          </Link>
        </div>
      </div>
      <Button type="submit" variant="night" size="lg" disabled={busy} className="w-full">
        {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
        {busy ? t("login.submitting") : t("login.submit")}
        {!busy && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />}
      </Button>
      <p className="text-center text-sm text-ink-muted">
        {t("login.noAccount")}{" "}
        <Link href={next ? { pathname: "/register", query: { next } } : "/register"} className="font-semibold text-night underline decoration-gold-400 decoration-1 underline-offset-4 transition-colors hover:text-gold-600">
          {t("login.register")}
        </Link>
      </p>
    </form>
  );
}
