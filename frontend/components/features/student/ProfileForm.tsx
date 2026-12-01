"use client";
// Editable student profile (PUT /api/me/profile). Email is shown read-only.
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Loader2, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { phonePattern } from "@/lib/forms";
import { updateProfile } from "@/services/student.service";
import type { StudentProfile } from "@/types";

type Key = "firstName" | "lastName" | "phoneNumber" | "dateOfBirth";

export function ProfileForm({ initial }: { initial: StudentProfile }) {
  const t = useTranslations("Student.profile");
  const f = useTranslations("Form");
  const a = useTranslations("Auth");
  const router = useRouter();
  const [v, setV] = useState({
    firstName: initial.firstName,
    lastName: initial.lastName,
    phoneNumber: initial.phoneNumber ?? "",
    dateOfBirth: initial.dateOfBirth ?? "",
    street: initial.street ?? "",
    city: initial.city ?? "",
    postalCode: initial.postalCode ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const set = (k: keyof typeof v, value: string) => {
    setV((s) => ({ ...s, [k]: value }));
    setErrors((e) => ({ ...e, [k]: undefined }));
    if (state !== "saving") setState("idle");
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: Partial<Record<Key, string>> = {};
    if (!v.firstName.trim()) errs.firstName = f("errors.required");
    if (!v.lastName.trim()) errs.lastName = f("errors.required");
    if (v.phoneNumber.trim() && !phonePattern.test(v.phoneNumber.trim())) errs.phoneNumber = f("errors.phone");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState("saving");
    try {
      await updateProfile({
        firstName: v.firstName.trim(),
        lastName: v.lastName.trim(),
        phoneNumber: v.phoneNumber.trim() || null,
        dateOfBirth: v.dateOfBirth || null,
        street: v.street.trim() || null,
        city: v.city.trim() || null,
        postalCode: v.postalCode.trim() || null,
      });
      setState("saved");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
        const mapped: Partial<Record<Key, string>> = {};
        for (const k of Object.keys(err.fieldErrors) as Key[]) mapped[k] = f("errors.invalid");
        setErrors(mapped);
      }
      setState("error");
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-10">
      <section className="rounded-[2rem] border border-ivory-200 bg-white p-8 sm:p-10">
        <h2 className="font-display text-2xl font-medium text-night">{t("personal")}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <TextField label={a("firstName")} autoComplete="given-name" icon={<User className="h-5 w-5" />} value={v.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
          <TextField label={a("lastName")} autoComplete="family-name" value={v.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} />
          <TextField label={f("email")} type="email" icon={<Mail className="h-5 w-5" />} value={initial.email} readOnly disabled hint={t("emailHint")} className="sm:col-span-2" />
          <TextField label={f("phone")} type="tel" autoComplete="tel" icon={<Phone className="h-5 w-5" />} value={v.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} error={errors.phoneNumber} />
          <TextField label={t("dateOfBirth")} type="date" value={v.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} error={errors.dateOfBirth} />
        </div>
      </section>

      <section className="rounded-[2rem] border border-ivory-200 bg-white p-8 sm:p-10">
        <h2 className="font-display text-2xl font-medium text-night">{t("address")}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-6">
          <TextField label={t("street")} autoComplete="street-address" value={v.street} onChange={(e) => set("street", e.target.value)} className="sm:col-span-6" />
          <TextField label={t("city")} autoComplete="address-level2" value={v.city} onChange={(e) => set("city", e.target.value)} className="sm:col-span-4" />
          <TextField label={t("postalCode")} autoComplete="postal-code" value={v.postalCode} onChange={(e) => set("postalCode", e.target.value)} className="sm:col-span-2" />
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-end gap-5">
        {state === "saved" && (
          <p role="status" className="flex items-center gap-2 font-display text-lg italic text-emerald-700 animate-[fade-in_300ms_ease-out]">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
            {t("saved")}
          </p>
        )}
        {state === "error" && (
          <p role="alert" className="text-sm text-rose-600">
            {t("error")}
          </p>
        )}
        <Button type="submit" variant="night" size="lg" disabled={state === "saving"}>
          {state === "saving" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
          {state === "saving" ? t("saving") : t("save")}
        </Button>
      </div>
    </form>
  );
}
