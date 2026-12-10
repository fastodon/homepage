/** Night-sky background and wave edges, in the spirit of joinmastodon.org's hero and footer. */

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Deterministic, so server and client render the same stars. */
export function Starfield({ seed = 7, count = 110, className = "" }: { seed?: number; count?: number; className?: string }) {
  const rand = mulberry32(seed)
  const stars = Array.from({ length: count }, () => ({
    x: rand() * 1440,
    y: rand() * 900,
    r: 0.5 + rand() * rand() * 1.9,
    o: 0.25 + rand() * 0.7,
  }))
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      {stars.map((s, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- a fixed list that never reorders
        <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r.toFixed(2)} fill="white" opacity={s.o.toFixed(2)} />
      ))}
    </svg>
  )
}

/** Soft blurple glows behind the hero copy. */
export function Glow({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-1/3 left-1/2 h-[70rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,100,255,0.35),transparent)]" />
      <div className="absolute -right-1/4 bottom-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(131,68,145,0.35),transparent)]" />
    </div>
  )
}

const WAVE = "M0 72C160 30 330 8 520 30C700 51 820 104 1010 98C1190 92 1320 40 1440 20V120H0Z"
const WAVE_BACK = "M0 40C190 86 360 104 560 82C760 60 900 6 1100 16C1260 24 1370 64 1440 84V120H0Z"

/** The wavy top of the footer. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`block h-10 w-full md:h-16 ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path d={WAVE_BACK} className="fill-nightshade-600" />
      <path d={WAVE} className="fill-nightshade-900" />
    </svg>
  )
}
