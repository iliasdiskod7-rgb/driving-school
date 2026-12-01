"use client";
// Contact form → POST /api/contact-messages. Client validation, server field errors, honeypot, success animation.
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Loader2, Mail, Phone, Send, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox, Honeypot, TextArea, TextField } from "@/components/ui/Field";
import { ApiError } from "@/lib/api/client";
import { emailPattern, phonePattern, type FieldErrors } from "@/lib/forms";
import { submitContactMessage } from "@/services/contact.service";

type Key = "fullName" | "email" | "phoneNumber" | "subject" | "message" | "consentGiven";
const empty = { fullName: "", email: "", phoneNumber: "", subject: "", message: "", consentGiven: false, website: "" };

export function ContactForm() {
  const t = useTranslations("Form");
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors<Key>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const set = <K extends keyof typeof empty>(k: K, v: (typeof empty)[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function validate(): FieldErrors<Key> {
    const e: FieldErrors<Key> = {};
    if (!values.fullName.trim()) e.fullName = t("errors.required");
    if (!values.email.trim()) e.email = t("errors.required");
    else if (!emailPattern.test(values.email.trim())) e.email = t("errors.email");
    if (values.phoneNumber.trim() && !phonePattern.test(values.phoneNumber.trim())) e.phoneNumber = t("errors.phone");
    if (values.message.trim().length < 10) e.message = values.message.trim() ? t("errors.minMessage") : t("errors.required");
    if (!values.consentGiven) e.consentGiven = t("errors.consent");
    return e;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setFormError(null);
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      await submitContactMessage({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phoneNumber: values.phoneNumber.trim() || undefined,
        subject: values.subject.trim() || undefined,
        message: values.message.trim(),
        consentGiven: values.consentGiven,
        website: values.website,
      });
      setStatus("sent");
      setValues(empty);
    } catch (err) {
      setStatus("idle");
      if (err instanceof ApiError && err.status === 400) {
        const server: FieldErrors<Key> = {};
        for (const k of Object.keys(err.fieldErrors) as Key[]) server[k] = t("errors.invalid");
        setErrors(server);
      } else {
        setFormError(err instanceof ApiError && err.status === 429 ? t("errorRateLimit") : t("errorGeneric"));
      }
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-[fade-in_500ms_ease-out]">
        <span className="relative grid h-20 w-20 place-items-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold-300" />
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-night text-gold-300 ring-1 ring-gold-400/50 shadow-xl">
            <CheckCircle2 className="h-10 w-10" aria-hidden />
          </span>
        </span>
        <h3 className="mt-8 font-display text-3xl font-medium text-night">{t("successTitle")}</h3>
        <p className="mt-2 max-w-sm text-ink-muted">{t("successText")}</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          {t("sendAnother")}
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot value={values.website} onChange={(v) => set("website", v)} />
      <TextField label={t("fullName")} autoComplete="name" icon={<User className="h-5 w-5" />} value={values.fullName} onChange={(e) => set("fullName", e.target.value)} error={errors.fullName} />
      <TextField label={t("email")} type="email" autoComplete="email" icon={<Mail className="h-5 w-5" />} value={values.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
      <TextField label={t("phone")} hint={t("optional")} type="tel" autoComplete="tel" icon={<Phone className="h-5 w-5" />} value={values.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} error={errors.phoneNumber} />
      <TextField label={t("subject")} hint={t("optional")} value={values.subject} onChange={(e) => set("subject", e.target.value)} error={errors.subject} />
      <TextArea className="sm:col-span-2" label={t("message")} value={values.message} onChange={(e) => set("message", e.target.value)} error={errors.message} />
      <Checkbox className="sm:col-span-2" label={t("consent")} checked={values.consentGiven} onChange={(e) => set("consentGiven", e.target.checked)} error={errors.consentGiven} />

      {formError && (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:col-span-2">
          {formError}
        </p>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" variant="night" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
          {status === "sending" ? t("submitting") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
