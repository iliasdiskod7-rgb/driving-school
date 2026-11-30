"use client";
// 3-step pre-registration wizard → POST /api/contact-messages/pre-registration.
// Step 1: licence category · Step 2: contact details · Step 3: call time, note, consent.
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Mail, Phone, User } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Honeypot, TextArea, TextField } from "@/components/ui/Field";
import { VehicleIcon } from "@/components/ui/VehicleIcon";
import { ApiError } from "@/lib/api/client";
import { vehicleFor } from "@/lib/content/licenses";
import { emailPattern, phonePattern, type FieldErrors } from "@/lib/forms";
import { cn } from "@/lib/utils/cn";
import { submitPreRegistration } from "@/services/contact.service";
import type { LicenseCategory } from "@/types";

type Key = "category" | "fullName" | "email" | "phoneNumber" | "consentGiven";
const times = ["morning", "noon", "afternoon", "any"] as const;

export function PreRegistrationForm({ categories, initialSlug }: { categories: LicenseCategory[]; initialSlug?: string }) {
  const t = useTranslations("PreRegistration");
  const f = useTranslations("Form");
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [v, setV] = useState({
    category: categories.some((c) => c.slug === initialSlug) ? initialSlug! : "",
    fullName: "",
    email: "",
    phoneNumber: "",
    time: "any" as (typeof times)[number],
    message: "",
    consentGiven: false,
    website: "",
  });
  const [errors, setErrors] = useState<FieldErrors<Key>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const steps = [t("steps.category"), t("steps.details"), t("steps.preferences")];
  const selected = categories.find((c) => c.slug === v.category);

  const set = <K extends keyof typeof v>(k: K, value: (typeof v)[K]) => {
    setV((s) => ({ ...s, [k]: value }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function validateStep(i: number): FieldErrors<Key> {
    const e: FieldErrors<Key> = {};
    if (i === 0 && !v.category) e.category = t("errors.category");
    if (i === 1) {
      if (!v.fullName.trim()) e.fullName = f("errors.required");
      if (!v.email.trim()) e.email = f("errors.required");
      else if (!emailPattern.test(v.email.trim())) e.email = f("errors.email");
      if (!v.phoneNumber.trim()) e.phoneNumber = f("errors.required");
      else if (!phonePattern.test(v.phoneNumber.trim())) e.phoneNumber = f("errors.phone");
    }
    if (i === 2 && !v.consentGiven) e.consentGiven = f("errors.consent");
    return e;
  }

  function go(next: number) {
    if (next > step) {
      const e = validateStep(step);
      setErrors(e);
      if (Object.keys(e).length) return;
    }
    setDir(next > step ? "fwd" : "back");
    setStep(next);
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (step < 2) return go(step + 1);
    setFormError(null);
    const e = validateStep(2);
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      await submitPreRegistration({
        fullName: v.fullName.trim(),
        email: v.email.trim(),
        phoneNumber: v.phoneNumber.trim(),
        licenseCategorySlug: v.category,
        preferredContactTime: t(`times.${v.time}`),
        message: v.message.trim() || undefined,
        consentGiven: v.consentGiven,
        website: v.website,
      });
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      if (err instanceof ApiError && err.status === 400) {
        const fe = err.fieldErrors;
        const mapped: FieldErrors<Key> = {};
        if (fe.licenseCategorySlug) mapped.category = t("errors.category");
        for (const k of ["fullName", "email", "phoneNumber"] as const) if (fe[k]) mapped[k] = f("errors.invalid");
        setErrors(mapped);
        setDir("back");
        setStep(mapped.category ? 0 : mapped.fullName || mapped.email || mapped.phoneNumber ? 1 : 2);
      } else {
        setFormError(err instanceof ApiError && err.status === 429 ? f("errorRateLimit") : f("errorGeneric"));
      }
    }
  }

  if (status === "sent") {
    return (
      <div className="relative overflow-hidden py-14 text-center animate-[fade-in_500ms_ease-out]">
        {/* confetti */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-0 h-2.5 w-1.5 rounded-sm animate-[confetti_2.4s_ease-in_forwards]"
              style={{
                left: `${(i * 37) % 100}%`,
                backgroundColor: ["#2550e9", "#fbbf24", "#22c55e", "#f43f5e"][i % 4],
                animationDelay: `${(i % 6) * 120}ms`,
              }}
            />
          ))}
        </div>
        <span className="relative mx-auto grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400" />
          <span className="relative grid h-24 w-24 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30">
            <CheckCircle2 className="h-12 w-12" aria-hidden />
          </span>
        </span>
        <h2 className="mt-8 text-3xl font-extrabold text-ink">{t("successTitle")}</h2>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-muted">{t("successText", { code: selected?.code ?? "" })}</p>
        <ButtonLink href="/" variant="outline" size="lg" className="mt-8">
          {t("successBack")}
        </ButtonLink>
      </div>
    );
  }

  const anim = dir === "fwd" ? "animate-[step-in-right_400ms_ease-out]" : "animate-[step-in-left_400ms_ease-out]";

  return (
    <form noValidate onSubmit={onSubmit} className="relative">
      <Honeypot value={v.website} onChange={(x) => set("website", x)} />

      {/* progress */}
      <div>
        <p className="text-sm font-semibold text-ink-soft">{t("stepOf", { current: step + 1, total: steps.length })}</p>
        <ol className="mt-4 grid grid-cols-3 gap-3">
          {steps.map((label, i) => (
            <li key={label}>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className={cn("h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-all duration-500 ease-out", i <= step ? "w-full" : "w-0")} />
              </div>
              <p className={cn("mt-2 flex items-center gap-1.5 text-xs font-semibold sm:text-sm", i <= step ? "text-brand-700" : "text-ink-soft")}>
                {i < step && <Check className="h-4 w-4" aria-hidden />}
                {label}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div key={step} className={cn("mt-10", anim)}>
        {step === 0 && (
          <fieldset>
            <legend className="text-2xl font-bold text-ink">{t("chooseCategory")}</legend>
            <div role="radiogroup" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {categories.map((c) => {
                const active = v.category === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => set("category", c.slug)}
                    className={cn(
                      "group relative flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition-all duration-200",
                      active ? "border-brand-600 bg-brand-50 shadow-lg shadow-brand-700/10" : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-brand-300",
                    )}
                  >
                    {active && (
                      <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-white animate-[fade-in_200ms_ease-out]">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    )}
                    <VehicleIcon kind={vehicleFor(c.code)} className={cn("h-9 w-9 transition-transform group-hover:scale-110", active ? "text-brand-700" : "text-ink-soft")} strokeWidth={1.5} />
                    <span className="text-lg font-extrabold text-ink">{c.code}</span>
                    <span className="line-clamp-2 text-xs text-ink-muted">{c.name.replace(/\s*\([^)]*\)$/, "")}</span>
                  </button>
                );
              })}
            </div>
            {errors.category && (
              <p role="alert" className="mt-4 text-sm font-medium text-rose-600">
                {errors.category}
              </p>
            )}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="grid gap-5">
            <legend className="mb-6 text-2xl font-bold text-ink">{t("detailsTitle")}</legend>
            <TextField label={f("fullName")} autoComplete="name" autoFocus icon={<User className="h-5 w-5" />} value={v.fullName} onChange={(e) => set("fullName", e.target.value)} error={errors.fullName} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label={f("email")} type="email" autoComplete="email" icon={<Mail className="h-5 w-5" />} value={v.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
              <TextField label={f("phone")} type="tel" autoComplete="tel" icon={<Phone className="h-5 w-5" />} value={v.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} error={errors.phoneNumber} />
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="grid gap-6">
            <legend className="mb-6 text-2xl font-bold text-ink">{t("preferencesTitle")}</legend>
            <div role="radiogroup" className="flex flex-wrap gap-2">
              {times.map((tm) => (
                <button
                  key={tm}
                  type="button"
                  role="radio"
                  aria-checked={v.time === tm}
                  onClick={() => set("time", tm)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                    v.time === tm ? "bg-brand-700 text-white shadow-md shadow-brand-700/25" : "bg-slate-100 text-ink-muted hover:bg-slate-200",
                  )}
                >
                  {t(`times.${tm}`)}
                </button>
              ))}
            </div>
            <TextArea label={t("messageLabel")} hint={f("optional")} placeholder={t("messagePlaceholder")} value={v.message} onChange={(e) => set("message", e.target.value)} />

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-ink-soft">{t("summary")}</p>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  {selected && <VehicleIcon kind={vehicleFor(selected.code)} className="h-5 w-5 text-brand-700" />}
                  <dd className="font-semibold text-ink">{selected?.name}</dd>
                </div>
                <dd className="text-ink-muted">{v.fullName}</dd>
                <dd className="text-ink-muted">{v.email}</dd>
                <dd className="text-ink-muted">{v.phoneNumber}</dd>
              </dl>
            </div>

            <Checkbox label={f("consent")} checked={v.consentGiven} onChange={(e) => set("consentGiven", e.target.checked)} error={errors.consentGiven} />
          </fieldset>
        )}
      </div>

      {formError && (
        <p role="alert" className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {formError}
        </p>
      )}

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
        {step > 0 ? (
          <Button type="button" variant="ghost" onClick={() => go(step - 1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t("back")}
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
          {step < 2 ? t("next") : status === "sending" ? f("submitting") : t("submit")}
          {step < 2 && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
