// Form controls with label, optional hint, inline error and accessible wiring (aria-invalid / aria-describedby).
import { useId, type ComponentProps, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const control =
  "block w-full rounded-xl border bg-white px-4 py-3.5 text-night placeholder:text-ink-soft/60 transition-all duration-300 focus:outline-none focus:ring-4";
const ok = "border-ivory-200 hover:border-gold-300 focus:border-gold-500 focus:ring-gold-400/15";
const bad = "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15";

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
}

function Label({ htmlFor, label, hint }: { htmlFor: string; label: string; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-night">
      {label}
      {hint && <span className="font-display text-xs font-normal normal-case italic tracking-normal text-ink-soft">{hint}</span>}
    </label>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <div className={cn("grid transition-all duration-200", error ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
      <p id={id} className="flex min-h-0 items-center gap-1.5 overflow-hidden pt-1.5 text-sm text-rose-600" role={error ? "alert" : undefined}>
        {error && <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />}
        {error}
      </p>
    </div>
  );
}

export function TextField({ label, error, hint, icon, className, ...props }: FieldProps & ComponentProps<"input">) {
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <Label htmlFor={id} label={label} hint={hint} />
      <div className="relative">
        {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold-500">{icon}</span>}
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className={cn(control, error ? bad : ok, icon ? "pl-11" : undefined)}
          {...props}
        />
      </div>
      <ErrorText id={errId} error={error} />
    </div>
  );
}

export function TextArea({ label, error, hint, className, ...props }: FieldProps & ComponentProps<"textarea">) {
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <Label htmlFor={id} label={label} hint={hint} />
      <textarea
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={cn(control, "min-h-32 resize-y", error ? bad : ok)}
        {...props}
      />
      <ErrorText id={errId} error={error} />
    </div>
  );
}

export function Checkbox({ label, error, className, ...props }: { label: ReactNode; error?: string } & ComponentProps<"input">) {
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-ink-muted">
        <input
          id={id}
          type="checkbox"
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-ivory-200 accent-gold-500"
          {...props}
        />
        <span>{label}</span>
      </label>
      <ErrorText id={errId} error={error} />
    </div>
  );
}

/** Hidden honeypot input: invisible to people and screen readers, often filled by bots. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
