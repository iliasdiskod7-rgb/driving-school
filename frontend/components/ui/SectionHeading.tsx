// Section title block: small eyebrow label, heading and optional subtitle.
import { cn } from "@/lib/utils/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest",
          tone === "dark" ? "text-brand-600" : "text-accent-300",
        )}
      >
        <span className={cn("h-px w-6", tone === "dark" ? "bg-brand-400" : "bg-accent-300")} />
        {eyebrow}
      </p>
      <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl", tone === "dark" ? "text-ink" : "text-white")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 text-lg", tone === "dark" ? "text-ink-muted" : "text-brand-100")}>{subtitle}</p>
      )}
    </Reveal>
  );
}
