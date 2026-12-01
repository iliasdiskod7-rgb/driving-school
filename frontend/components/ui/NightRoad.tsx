// Cinematic night-road scene (pure SVG + CSS): city skyline with twinkling windows, perspective road,
// and long-exposure light trails — white/gold headlights coming towards you, red tail-lights driving away.

const VP = { x: 800, y: 560 }; // vanishing point on the horizon

// Deterministic pseudo-random so server and client render identical markup.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const buildings = Array.from({ length: 34 }, (_, i) => {
  const w = 26 + rand(i) * 34;
  const h = 40 + rand(i + 100) * (i % 5 === 0 ? 150 : 90);
  return { x: i * 48 - 10, w, h };
});

const windows = buildings.flatMap((b, i) =>
  Array.from({ length: 3 }, (_, j) => ({
    x: b.x + 6 + rand(i * 7 + j) * (b.w - 12),
    y: VP.y - 8 - rand(i * 13 + j) * (b.h - 16),
    d: (rand(i * 3 + j) * 4).toFixed(2),
  })),
).filter((_, i) => i % 2 === 0);

const stars = Array.from({ length: 40 }, (_, i) => ({ x: rand(i + 500) * 1600, y: rand(i + 900) * 380, r: 0.6 + rand(i + 50) * 1.1, d: (rand(i + 70) * 5).toFixed(2) }));

// Light trails from the vanishing point down to the bottom edge.
const oncoming = [
  "M796 562 C 770 640, 600 780, 120 905",
  "M797 562 C 778 650, 660 800, 330 905",
  "M798 562 C 786 660, 720 810, 540 905",
];
const away = [
  "M804 562 C 830 640, 1000 780, 1480 905",
  "M803 562 C 822 650, 940 800, 1270 905",
  "M802 562 C 814 660, 880 810, 1060 905",
];

export function NightRoad({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="nr-sky" cx="0.5" cy="0.62" r="0.75">
          <stop offset="0" stopColor="#1f2b52" />
          <stop offset="0.55" stopColor="#0d1430" />
          <stop offset="1" stopColor="#05070f" />
        </radialGradient>
        <linearGradient id="nr-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141c38" />
          <stop offset="1" stopColor="#020306" />
        </linearGradient>
        <linearGradient id="nr-head" gradientUnits="userSpaceOnUse" x1="800" y1="560" x2="800" y2="905">
          <stop offset="0" stopColor="#f6efe0" stopOpacity="0" />
          <stop offset="0.35" stopColor="#f6efe0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#dcc493" />
        </linearGradient>
        <linearGradient id="nr-tail" gradientUnits="userSpaceOnUse" x1="800" y1="560" x2="800" y2="905">
          <stop offset="0" stopColor="#ff5a4f" stopOpacity="0" />
          <stop offset="0.4" stopColor="#ff4d42" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ff2d20" />
        </linearGradient>
        <filter id="nr-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="nr-soft">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      <rect width="1600" height="900" fill="url(#nr-sky)" />

      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#f6efe0" className="animate-twinkle" style={{ animationDelay: `${s.d}s` }} />
      ))}

      {/* horizon glow */}
      <ellipse cx={VP.x} cy={VP.y} rx="620" ry="70" fill="#c9a96e" opacity="0.16" filter="url(#nr-soft)" />

      {/* skyline */}
      <g fill="#090e1f">
        {buildings.map((b, i) => (
          <rect key={i} x={b.x} y={VP.y - b.h} width={b.w} height={b.h} />
        ))}
      </g>
      {windows.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width="2.4" height="3" fill="#eadbb8" className="animate-twinkle" style={{ animationDelay: `${w.d}s` }} />
      ))}

      {/* road */}
      <polygon points="770,560 830,560 1720,900 -120,900" fill="url(#nr-road)" />
      <line x1="772" y1="560" x2="-60" y2="900" stroke="#eadbb8" strokeOpacity="0.18" strokeWidth="2" />
      <line x1="828" y1="560" x2="1660" y2="900" stroke="#eadbb8" strokeOpacity="0.18" strokeWidth="2" />
      <line x1="800" y1="562" x2="800" y2="900" stroke="#eadbb8" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="6 14" />

      {/* long-exposure streaks (static, faint) */}
      <g fill="none" strokeLinecap="round" opacity="0.55">
        {oncoming.map((d) => <path key={d} d={d} stroke="url(#nr-head)" strokeWidth="2" />)}
        {away.map((d) => <path key={d} d={d} stroke="url(#nr-tail)" strokeWidth="2" />)}
      </g>

      {/* moving light trails */}
      <g fill="none" strokeLinecap="round" filter="url(#nr-glow)">
        {oncoming.map((d, i) => (
          <path key={d} d={d} stroke="url(#nr-head)" strokeWidth={4 + i * 1.5} strokeDasharray="220 1180"
            className={i % 2 ? "animate-trail-slow" : "animate-trail"} style={{ animationDelay: `${-i * 1.1}s` }} />
        ))}
        {away.map((d, i) => (
          <path key={d} d={d} stroke="url(#nr-tail)" strokeWidth={3.5 + i * 1.5} strokeDasharray="180 1220"
            className={i % 2 ? "animate-trail" : "animate-trail-slow"} style={{ animationDelay: `${-i * 1.6}s`, animationDirection: "reverse" }} />
        ))}
      </g>
    </svg>
  );
}
