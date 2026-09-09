/**
 * Deterministic thumbnail placeholders.
 * Real projects should swap these for exported AVIF/WebP screenshots —
 * kept as inline SVG data URIs so the demo ships with zero external
 * image requests and a stable, on-brand look.
 */

const PALETTES: Array<[string, string]> = [
  ['#1a1f0f', '#3a4a12'],
  ['#12131a', '#242a3d'],
  ['#171310', '#3d2c17'],
  ['#0f1a16', '#173d2e'],
  ['#1a1210', '#3d1f17'],
  ['#10131a', '#1c2340'],
  ['#141a10', '#2c3d17'],
  ['#1a1017', '#3d1730'],
]

function hash(seed: string): number {
  let h = 0
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

export function thumbUri(seed: string, label: string, accent = false): string {
  const idx = hash(seed) % PALETTES.length
  const [c1, c2] = PALETTES[idx]
  const lime = accent ? '#D4FF4F' : '#3a4020'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="${c1}"/>
    <rect width="800" height="500" fill="url(#g)"/>
    <g opacity="0.5">
      <line x1="0" y1="120" x2="800" y2="120" stroke="#ffffff" stroke-opacity="0.06"/>
      <line x1="0" y1="380" x2="800" y2="380" stroke="#ffffff" stroke-opacity="0.06"/>
      <line x1="266" y1="0" x2="266" y2="500" stroke="#ffffff" stroke-opacity="0.06"/>
      <line x1="533" y1="0" x2="533" y2="500" stroke="#ffffff" stroke-opacity="0.06"/>
    </g>
    <circle cx="700" cy="80" r="60" fill="${lime}" opacity="0.5"/>
    <text x="40" y="440" font-family="monospace" font-size="22" letter-spacing="2" fill="#FAFAFA" fill-opacity="0.8">${label}</text>
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
