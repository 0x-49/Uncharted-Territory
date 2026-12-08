// Signature device, part 1: the "market morning route" drawn on a topographic chart.
// Pure SVG + CSS. The final state (full route, every waypoint) is the default paint; the
// draw-in is a CSS animation that ends on that state, so static shots, JS-off and
// prefers-reduced-motion all show the complete chart.
const CONTOURS = [
  'M-20 300 C 60 250, 120 330, 200 280 S 340 210, 420 250 S 520 300, 560 260',
  'M-20 260 C 70 210, 140 290, 220 240 S 350 170, 430 210 S 520 250, 560 220',
  'M-20 220 C 80 170, 150 250, 240 200 S 360 130, 440 170 S 530 210, 560 180',
  'M-20 180 C 90 130, 170 210, 250 160 S 370 90, 450 130 S 530 170, 560 140',
  'M-20 140 C 100 95, 180 170, 260 120 S 380 55, 460 95 S 540 130, 560 105',
  'M-20 100 C 110 60, 190 130, 270 85 S 390 25, 470 60 S 540 90, 560 70',
]
const RINGS = [70, 52, 36, 22]

const WAYPOINTS = [
  { x: 60, y: 300, label: 'SUNDAY SCANS', sub: 'prep the week', d: 0.5 },
  { x: 175, y: 228, label: '9:00 ZOOM', sub: 'game plan + watchlist', d: 1.0 },
  { x: 300, y: 178, label: '9:30 OPEN', sub: 'traded live on screen', d: 1.5 },
  { x: 410, y: 96, label: 'RECAP', sub: 'recorded, same day', d: 2.0 },
]

export default function RouteChart() {
  return (
    <figure className="relative mx-auto w-full max-w-[560px]" aria-label="Illustrated route of a market day inside Uncharted Territory">
      <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#11131b] to-[#0b0c10] p-3 sm:p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
          <span>Chart UT-01 · Market morning</span>
          <span className="hidden sm:inline">40°N 74°W · ET</span>
        </div>
        <svg viewBox="0 0 540 340" className="w-full h-auto block rounded-2xl bg-[#0d0f15]" role="img" aria-hidden="true">
          <defs>
            <linearGradient id="utRoute" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <mask id="utDrawMask" maskUnits="userSpaceOnUse" x="0" y="0" width="540" height="340">
              <path className="ut-draw" d="M60 300 C 110 280, 130 240, 175 228 S 250 200, 300 178 S 370 130, 410 96 L 455 70" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" pathLength="1000" strokeDasharray="1000 1000" />
            </mask>
            <pattern id="utGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M30 0H0V30" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="540" height="340" fill="url(#utGrid)" />
          <g className="ut-contours" fill="none" stroke="rgba(245,158,11,0.16)" strokeWidth="1">
            {CONTOURS.map((d, i) => (
              <path key={i} d={d} style={{ '--i': i }} />
            ))}
          </g>
          <g fill="none" stroke="rgba(16,185,129,0.22)" strokeWidth="1">
            {RINGS.map((r, i) => (
              <ellipse key={r} cx="440" cy="92" rx={r * 1.3} ry={r * 0.8} className="ut-ring" style={{ '--i': i }} />
            ))}
          </g>
          <path
            className="ut-route"
            d="M60 300 C 110 280, 130 240, 175 228 S 250 200, 300 178 S 370 130, 410 96 L 455 70"
            fill="none"
            stroke="url(#utRoute)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="9 9"
            pathLength="1000"
            mask="url(#utDrawMask)"
          />
          {WAYPOINTS.map((w) => (
            <g key={w.label} className="ut-pin" style={{ '--d': `${w.d}s` }}>
              <circle cx={w.x} cy={w.y} r="13" fill="rgba(245,158,11,0.12)" className="ut-pin-halo" />
              <circle cx={w.x} cy={w.y} r="5.5" fill="#0d0f15" stroke="#f59e0b" strokeWidth="2.5" />
              <text x={w.x + 14} y={w.y - 10} fill="#eef0f8" fontSize="13" fontFamily="var(--font-bebas)" letterSpacing="1.5">{w.label}</text>
              <text x={w.x + 14} y={w.y + 4} fill="rgba(238,240,248,0.5)" fontSize="9.5" fontFamily="var(--font-fira-code)">{w.sub}</text>
            </g>
          ))}
          <g className="ut-flag" transform="translate(455 70)">
            <line x1="0" y1="0" x2="0" y2="-34" stroke="#eef0f8" strokeWidth="2" />
            <path d="M0 -34 L22 -27 L0 -20 Z" fill="#10b981" />
          </g>
          <g transform="translate(500 300)" className="ut-compass" aria-hidden="true">
            <circle r="22" fill="none" stroke="rgba(255,255,255,0.12)" />
            <path d="M0 -18 L5 0 L0 18 L-5 0 Z" fill="rgba(245,158,11,0.75)" />
            <text y="-26" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="var(--font-fira-code)">N</text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-center lg:text-left text-[11px] text-white/45 font-mono">
        Illustration of the daily routine described on the Whop listing. Not a price chart.
      </figcaption>
    </figure>
  )
}
