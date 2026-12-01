// Circular progress (gold gradient stroke) that draws in on load. Reduced-motion users see it instantly.
export function ProgressRing({ done, total, label, sub, size = 148 }: { done: number; total: number; label: string; sub: string; size?: number }) {
  const r = 58;
  const c = 2 * Math.PI * r;
  const pct = total > 0 ? Math.min(done / total, 1) : 0;
  const id = `ring-${label.replace(/\W/g, "")}`;
  return (
    <figure className="flex flex-col items-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#eadbb8" />
              <stop offset="1" stopColor="#b8935a" />
            </linearGradient>
          </defs>
          <circle cx="70" cy="70" r={r} fill="none" stroke="#e9e1d3" strokeWidth="6" />
          <circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct)}
            className="animate-[ring-draw_1.6s_cubic-bezier(.2,.8,.2,1)_both]"
            style={{ "--ring-c": `${c}` } as React.CSSProperties}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span>
            <span className="block font-display text-4xl font-medium text-night">{Math.round(pct * 100)}%</span>
          </span>
        </div>
      </div>
      <figcaption className="mt-4">
        <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-night">{label}</span>
        <span className="mt-1 block font-display text-sm italic text-ink-soft">{sub}</span>
      </figcaption>
    </figure>
  );
}
