// Slow marquee of credentials in gold small caps, separated by diamond marks.
import { useTranslations } from "next-intl";

export function CredentialsStrip() {
  const t = useTranslations("Home");
  const items = t.raw("credentials") as string[];
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-night py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <ul className="flex w-max animate-marquee items-center gap-10 [animation-duration:60s]">
        {row.map((item, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.3em] text-gold-200/80">
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
          </li>
        ))}
      </ul>
    </div>
  );
}
