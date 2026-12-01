"use client";
// Student self-registration → POST /api/auth/register (signs in immediately) → /student.
import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Loader2, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox, TextField } from "@/components/ui/Field";
import { Link, useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { roleHome, safeNext } from "@/lib/auth/roles";
import { emailPattern, phonePattern } from "@/lib/forms";
import { register } from "@/services/auth.service";
import { FormAlert } from "./FormAlert";
import { meetsPolicy, PasswordField } from "./PasswordField";

type Key = "firstName" | "lastName" | "email" | "phoneNumber" | "password" | "confirm" | "acceptTerms";

export function RegisterForm({ next }: { next?: string }) {
  const t = useTranslations("Auth");
  const f = useTranslations("Form");
  const locale = useLocale();
  const router = useRouter();
  const [v, setV] = useState({ firstName: "", lastName: "", email: "", phoneNumber: "", password: "", confirm: "", acceptTerms: false });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [alert, setAlert] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = <K extends Key>(k: K, value: (typeof v)[K]) => {
    setV((s) => ({ ...s, [k]: value }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAlert(null);
    const errs: Partial<Record<Key, string>> = {};
    if (!v.firstName.trim()) errs.firstName = t("errors.required");
    if (!v.lastName.trim()) errs.lastName = t("errors.required");
    if (!v.email.trim()) errs.email = t("errors.required");
    else if (!emailPattern.test(v.email.trim())) errs.email = t("errors.email");
    if (v.phoneNumber.trim() && !phonePattern.test(v.phoneNumber.trim())) errs.phoneNumber = t("errors.phone");
    if (!meetsPolicy(v.password)) errs.password = t("errors.weakPassword");
    if (v.confirm !== v.password) errs.confirm = t("errors.mismatch");
    if (!v.acceptTerms) errs.acceptTerms = t("errors.terms");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const user = await register({
        firstName: v.firstName.trim(),
        lastName: v.lastName.trim(),
        email: v.email.trim(),
        phoneNumber: v.phoneNumber.trim() || undefined,
        password: v.password,
        acceptTerms: v.acceptTerms,
        locale,
      });
      router.replace(safeNext(next) ?? roleHome[user.role]);
      router.refresh();
    } catch (err) {
      setBusy(false);
      if (err instanceof ApiError && err.status === 409) setErrors({ email: t("register.emailTaken") });
      else if (err instanceof ApiError && err.status === 400) {
        const fe = err.fieldErrors;
        const mapped: Partial<Record<Key, string>> = {};
        for (const k of Object.keys(fe) as Key[]) mapped[k] = k === "password" ? t("errors.weakPassword") : f("errors.invalid");
        setErrors(mapped);
      } else if (err instanceof ApiError && err.status === 429) setAlert(t("errors.rateLimit"));
      else setAlert(t("errors.generic"));
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <FormAlert message={alert} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label={t("firstName")} autoComplete="given-name" autoFocus icon={<User className="h-5 w-5" />} value={v.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
        <TextField label={t("lastName")} autoComplete="family-name" value={v.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} />
      </div>
      <TextField label="Email" type="email" autoComplete="email" icon={<Mail className="h-5 w-5" />} value={v.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
      <TextField label={f("phone")} hint={f("optional")} type="tel" autoComplete="tel" icon={<Phone className="h-5 w-5" />} value={v.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} error={errors.phoneNumber} />
      <PasswordField label={t("password")} autoComplete="new-password" showStrength value={v.password} onChange={(e) => set("password", e.target.value)} error={errors.password} />
      <PasswordField label={t("confirmPassword")} autoComplete="new-password" value={v.confirm} onChange={(e) => set("confirm", e.target.value)} error={errors.confirm} />
      <Checkbox label={t("register.terms")} checked={v.acceptTerms} onChange={(e) => set("acceptTerms", e.target.checked)} error={errors.acceptTerms} />
      <Button type="submit" variant="night" size="lg" disabled={busy} className="w-full">
        {busy && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
        {busy ? t("register.submitting") : t("register.submit")}
        {!busy && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />}
      </Button>
      <p className="text-center text-sm text-ink-muted">
        {t("register.haveAccount")}{" "}
        <Link href="/login" className="font-semibold text-night underline decoration-gold-400 decoration-1 underline-offset-4 transition-colors hover:text-gold-600">
          {t("register.login")}
        </Link>
      </p>
    </form>
  );
}
