// Animated SVG scene: scrolling road, parallax trees/clouds, bouncing car with spinning wheels.
// Pure SVG + CSS animations (no images to license); swap for a real photo/video later if desired.

const spin = { transformBox: "fill-box", transformOrigin: "center" } as const;

function Tree({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 300) scale(${scale})`}>
      <rect x={-3} y={-28} width={6} height={28} rx={2} fill="#7c5a3c" />
      <circle cx={0} cy={-44} r={22} fill="#4ade80" />
      <circle cx={-10} cy={-36} r={14} fill="#22c55e" />
      <circle cx={9} cy={-52} r={10} fill="#86efac" opacity={0.8} />
    </g>
  );
}

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="white">
      <ellipse cx={0} cy={0} rx={34} ry={14} />
      <ellipse cx={-20} cy={4} rx={20} ry={11} />
      <ellipse cx={22} cy={5} rx={22} ry={10} />
      <ellipse cx={4} cy={-10} rx={18} ry={13} />
    </g>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 96)`}>
      <circle r={22} fill="#0f172a" />
      <g className="animate-spin [animation-duration:0.5s]" style={spin}>
        <circle r={12} fill="#cbd5e1" />
        <path d="M0 -12V12M-12 0H12M-8.5 -8.5L8.5 8.5M-8.5 8.5L8.5 -8.5" stroke="#64748b" strokeWidth={2.5} />
      </g>
      <circle r={4} fill="#334155" />
    </g>
  );
}

function CarShape() {
  return (
    <g>
      {/* shadow */}
      <ellipse cx={122} cy={120} rx={112} ry={7} fill="#0f172a" opacity={0.25} />
      {/* body */}
      <path
        d="M20 60 L58 26 Q68 16 88 16 L150 16 Q168 16 180 30 L204 54 L226 58 Q242 62 242 78 L242 90 Q242 98 234 98 L14 98 Q4 98 4 88 L4 74 Q4 62 20 60 Z"
        fill="#2550e9"
      />
      <path d="M8 76 L240 76" stroke="#1e33ad" strokeWidth={3} opacity={0.5} />
      {/* windows */}
      <path d="M64 32 Q72 24 88 24 L116 24 L116 56 L40 56 Z" fill="#dbe8fe" />
      <path d="M124 24 L150 24 Q162 24 172 34 L194 56 L124 56 Z" fill="#dbe8fe" />
      <path d="M70 30 L96 30 L80 50 L60 50 Z" fill="white" opacity={0.6} />
      {/* door line + handle */}
      <path d="M120 58 L120 94" stroke="#1e33ad" strokeWidth={2} opacity={0.6} />
      <rect x={128} y={64} width={14} height={3.5} rx={1.5} fill="#1e33ad" />
      {/* lights */}
      <rect x={228} y={66} width={12} height={8} rx={3} fill="#fcd34d" />
      <rect x={4} y={66} width={8} height={8} rx={2} fill="#ef4444" />
      {/* "L" learner plate on the roof (Greek learner cars carry a sign) */}
      <rect x={96} y={0} width={30} height={16} rx={3} fill="#fbbf24" stroke="#d97706" strokeWidth={1.5} />
      <text x={111} y={12.5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#0f172a">L</text>
      <Wheel cx={62} />
      <Wheel cx={190} />
    </g>
  );
}

export function HeroIllustration() {
  return (
    <svg viewBox="0 0 600 420" className="h-auto w-full" role="img" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfd5fe" />
          <stop offset="1" stopColor="#eff5ff" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#fde68a" stopOpacity={0} />
        </radialGradient>
        <clipPath id="scene">
          <rect width={600} height={420} rx={32} />
        </clipPath>
      </defs>

      <g clipPath="url(#scene)">
        <rect width={600} height={420} fill="url(#sky)" />
        <circle cx={490} cy={90} r={90} fill="url(#sun)" />
        <circle cx={490} cy={90} r={34} fill="#fcd34d" />

        {/* clouds drift slowly */}
        <g className="animate-scenery [animation-duration:60s]">
          {[0, 600].map((o) => (
            <g key={o}>
              <Cloud x={80 + o} y={70} />
              <Cloud x={300 + o} y={120} s={0.7} />
              <Cloud x={470 + o} y={50} s={0.55} />
            </g>
          ))}
        </g>

        {/* hills */}
        <path d="M0 260 Q90 190 190 240 T400 230 T600 220 V320 H0 Z" fill="#93b8fd" opacity={0.7} />
        <path d="M0 290 Q120 240 250 280 T600 260 V320 H0 Z" fill="#6091f9" opacity={0.55} />

        {/* trees scroll faster than clouds (parallax) */}
        <g className="animate-scenery">
          {[0, 600].map((o) => (
            <g key={o}>
              <Tree x={40 + o} />
              <Tree x={150 + o} scale={0.8} />
              <Tree x={270 + o} scale={1.1} />
              <Tree x={390 + o} scale={0.85} />
              <Tree x={500 + o} />
            </g>
          ))}
        </g>

        {/* road */}
        <rect y={300} width={600} height={120} fill="#334155" />
        <rect y={300} width={600} height={6} fill="#94a3b8" />
        <line x1={0} y1={368} x2={600} y2={368} stroke="#fbbf24" strokeWidth={6} strokeDasharray="40 30" className="animate-road" />
        <rect y={414} width={600} height={6} fill="#94a3b8" />

        {/* speed lines */}
        <g stroke="white" strokeLinecap="round" strokeWidth={3} opacity={0.7}>
          <line x1={110} y1={268} x2={150} y2={268} className="animate-pulse" />
          <line x1={90} y1={288} x2={140} y2={288} className="animate-pulse [animation-delay:300ms]" />
          <line x1={120} y1={308} x2={150} y2={308} className="animate-pulse [animation-delay:600ms]" />
        </g>

        {/* car */}
        <g transform="translate(170 205)">
          <g className="animate-bounce-soft">
            <CarShape />
          </g>
        </g>
      </g>
    </svg>
  );
}
