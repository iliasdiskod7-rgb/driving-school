"use client";
// Luxe 3-step pre-registration wizard → POST /api/contact-messages/pre-registration.
// Step 1: licence category (photo cards) · Step 2: contact details · Step 3: call time, note, consent.
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, Loader2, Mail, Phone, User } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Honeypot, TextArea, TextField } from "@/components/ui/Field";
import { SiteImage } from "@/components/ui/SiteImage";
import { ApiError } from "@/lib/api/client";
import { licenseImageKey } from "@/lib/content/images";
import { emailPattern, phonePattern, type FieldErrors } from "@/lib/forms";
import { cn } from "@/lib/utils/cn";
import { submitPreRegistration } from "@/services/contact.service";
import type { LicenseCategory } from "@/types";

type Key = "category" | "fullName" | "email" | "phoneNumber" | "consentGiven";
const times = ["morning", "noon", "afternoon", "any"] as const;
const shortName = (name: string) => name.replace(/\s*\([^)]*\)$/, "");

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
      <div className="relative overflow-hidden py-16 text-center animate-[fade-in_600ms_ease-out]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {Array.from({ length: 22 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-0 h-2.5 w-1 rounded-sm animate-[confetti_2.8s_ease-in_forwards]"
              style={{ left: `${(i * 37) % 100}%`, backgroundColor: ["#c9a96e", "#eadbb8", "#0b1124", "#b8935a"][i % 4], animationDelay: `${(i % 7) * 110}ms` }}
            />
          ))}
        </div>
        <span className="relative mx-auto grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold-300" />
          <span className="relative grid h-24 w-24 place-items-center rounded-full bg-night text-gold-300 shadow-2xl ring-1 ring-gold-400/50">
            <Check className="h-10 w-10" strokeWidth={1.5} aria-hidden />
          </span>
        </span>
        <h2 className="mt-10 font-display text-4xl font-medium text-night">{t("successTitle")}</h2>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-ink-muted">{t("successText", { code: selected?.code ?? "" })}</p>
        <ButtonLink href="/" variant="night" size="lg" className="mt-10">
          {t("successBack")}
        </ButtonLink>
      </div>
    );
  }

  const anim = dir === "fwd" ? "animate-[step-in-right_450ms_ease-out]" : "animate-[step-in-left_450ms_ease-out]";

  return (
    <form noValidate onSubmit={onSubmit} className="relative">
      <Honeypot value={v.website} onChange={(x) => set("website", x)} />

      {/* progress */}
      <ol className="grid grid-cols-3 gap-4">
        {steps.map((label, i) => (
          <li key={label}>
            <div className="h-px overflow-hidden bg-ivory-200">
              <div className={cn("h-full bg-gold-500 transition-all duration-700 ease-out", i <= step ? "w-full" : "w-0")} />
            </div>
            <p className={cn("mt-4 flex items-baseline gap-2 transition-colors", i <= step ? "text-night" : "text-ink-soft/70")}>
              <span className={cn("font-display text-2xl italic", i <= step ? "text-gold-500" : "")}>{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">{label}</span>
            </p>
          </li>
        ))}
      </ol>

      <div key={step} className={cn("mt-14", anim)}>
        {step === 0 && (
          <fieldset>
            <legend className="font-display text-3xl font-medium text-night sm:text-4xl">{t("chooseCategory")}</legend>
            <div role="radiogroup" className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {categories.map((c) => {
                const active = v.category === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => set("category", c.slug)}
                    className="group text-left"
                  >
                    <span className={cn("relative block aspect-[4/3] overflow-hidden rounded-2xl bg-night ring-2 transition-all duration-300", active ? "ring-gold-400" : "ring-transparent")}>
                      <SiteImage name={licenseImageKey(c.slug)} sizes="(min-width: 640px) 15rem, 45vw" className={cn("transition-all duration-700", active ? "scale-105 opacity-90" : "opacity-60 group-hover:scale-105 group-hover:opacity-80")} />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
                      <span className="absolute bottom-2 left-3 font-display text-4xl text-white">{c.code}</span>
                      <span className={cn("absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full transition-all duration-300", active ? "scale-100 bg-gold-400 text-night" : "scale-75 bg-white/10 text-transparent ring-1 ring-white/30")}>
                        <Check className="h-4 w-4" aria-hidden />
                      </span>
                    </span>
                    <span className={cn("mt-3 block text-sm leading-snug transition-colors", active ? "text-night" : "text-ink-muted")}>{shortName(c.name)}</span>
                  </button>
                );
              })}
            </div>
            {errors.category && (
              <p role="alert" className="mt-6 text-sm font-medium text-rose-600">
                {errors.category}
              </p>
            )}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="grid gap-6">
            <legend className="mb-8 font-display text-3xl font-medium text-night sm:text-4xl">{t("detailsTitle")}</legend>
            <TextField label={f("fullName")} autoComplete="name" autoFocus icon={<User className="h-5 w-5" />} value={v.fullName} onChange={(e) => set("fullName", e.target.value)} error={errors.fullName} />
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField label={f("email")} type="email" autoComplete="email" icon={<Mail className="h-5 w-5" />} value={v.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
              <TextField label={f("phone")} type="tel" autoComplete="tel" icon={<Phone className="h-5 w-5" />} value={v.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} error={errors.phoneNumber} />
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="grid gap-8">
            <legend className="mb-2 font-display text-3xl font-medium text-night sm:text-4xl">{t("preferencesTitle")}</legend>
            <div role="radiogroup" className="flex flex-wrap gap-3">
              {times.map((tm) => (
                <button
                  key={tm}
                  type="button"
                  role="radio"
                  aria-checked={v.time === tm}
                  onClick={() => set("time", tm)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-semibold ring-1 transition-all duration-300",
                    v.time === tm ? "bg-night text-gold-200 ring-night" : "text-ink-muted ring-ivory-200 hover:text-night hover:ring-gold-400",
                  )}
                >
                  {t(`times.${tm}`)}
                </button>
              ))}
            </div>
            <TextArea label={t("messageLabel")} hint={f("optional")} placeholder={t("messagePlaceholder")} value={v.message} onChange={(e) => set("message", e.target.value)} />

            {selected && (
              <div className="flex items-center gap-5 rounded-2xl border border-ivory-200 bg-ivory/60 p-4">
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-night">
                  <SiteImage name={licenseImageKey(selected.slug)} sizes="5rem" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">{t("summary")}</p>
                  <p className="mt-1 truncate font-display text-xl text-night">
                    {selected.code} · {shortName(selected.name)}
                  </p>
                  <p className="truncate text-sm text-ink-muted">
                    {v.fullName} · {v.email} · {v.phoneNumber}
                  </p>
                </div>
              </div>
            )}

            <Checkbox label={f("consent")} checked={v.consentGiven} onChange={(e) => set("consentGiven", e.target.checked)} error={errors.consentGiven} />
          </fieldset>
        )}
      </div>

      {formError && (
        <p role="alert" className="mt-8 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {formError}
        </p>
      )}

      <div className="mt-12 flex items-center justify-between gap-4 border-t border-ivory-200 pt-8">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-ink-muted transition-colors hover:text-night">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
            {t("back")}
          </button>
        ) : (
          <span />
        )}
        <Button type="submit" variant={step < 2 ? "night" : "gold"} size="lg" disabled={status === "sending"}>
          {status === "sending" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
          {step < 2 ? t("next") : status === "sending" ? f("submitting") : t("submit")}
          {status !== "sending" && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
