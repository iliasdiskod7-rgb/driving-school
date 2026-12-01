// Editorial section heading: small-caps eyebrow with gold hairline + serif title.
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils/cn";

export function LuxeHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <p className={cn("flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.32em]", center && "justify-center", tone === "dark" ? "text-gold-300" : "text-gold-600")}>
        <span className={cn("h-px w-10", tone === "dark" ? "bg-gold-300/60" : "bg-gold-500/60")} />
        {eyebrow}
        {center && <span className={cn("h-px w-10", tone === "dark" ? "bg-gold-300/60" : "bg-gold-500/60")} />}
      </p>
      <h2 className={cn("mt-6 font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl", tone === "dark" ? "text-white" : "text-night")}>{title}</h2>
      {subtitle && <p className={cn("mt-6 text-lg leading-relaxed", tone === "dark" ? "text-white/60" : "text-ink-muted")}>{subtitle}</p>}
    </Reveal>
  );
}
