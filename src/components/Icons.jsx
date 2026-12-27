const common = {
  width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const icons = {
  table: (
    <svg {...common}><path d="M3 8h18M5 8v11M19 8v11M5 13h14" /></svg>
  ),
  board: (
    <svg {...common}><rect x="3" y="6" width="15" height="12" rx="2" /><path d="M18 12h3" /><circle cx="20.5" cy="12" r="0.5" /></svg>
  ),
  shelf: (
    <svg {...common}><path d="M3 7h18M3 17h18M6 7v-3M18 17v-3M9 17v-4h3v4" /></svg>
  ),
  leaf: (
    <svg {...common}><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" /><path d="M5 19l7-7" /></svg>
  ),
}

export function TreeMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 6 L48 33 H40 L50 48 H14 L24 33 H16 Z" fill="currentColor" />
      <rect x="29" y="48" width="6" height="10" rx="1" fill="currentColor" />
    </svg>
  )
}

// Layered tree-line silhouette used at the bottom of the hero.
export function Treeline() {
  const tree = (x, h, w) => `M${x} 200 L${x} ${200 - h * 0.2} L${x - w} ${200 - h * 0.2} L${x} ${200 - h} L${x + w} ${200 - h * 0.2} L${x} ${200 - h * 0.2}Z`
  const back = [40, 120, 190, 270, 360, 430, 520, 610, 680, 770, 860, 940, 1030, 1110, 1190, 1280, 1370, 1440]
  const front = [0, 80, 150, 230, 320, 400, 480, 570, 650, 730, 820, 900, 990, 1070, 1150, 1240, 1320, 1400]
  return (
    <svg className="treeline" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <g fill="#2c4a3a" opacity="0.7">
        {back.map((x, i) => <path key={i} d={tree(x, 110 + ((i * 37) % 50), 22)} />)}
      </g>
      <g fill="#1e3328">
        {front.map((x, i) => <path key={i} d={tree(x + 20, 70 + ((i * 53) % 45), 26)} />)}
      </g>
      <path d="M0 185 Q 360 170 720 185 T 1440 182 V200 H0Z" fill="#f7f3ea" />
    </svg>
  )
}
