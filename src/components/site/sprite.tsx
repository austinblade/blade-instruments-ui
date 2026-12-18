// Sprite fills are fixed brand values (light), except the outline, which follows
// the theme via --pixel-outline so silhouettes hold on dark paper.
const fill: Record<string, string> = {
  k: 'var(--pixel-outline)',
  p: '#F3EEE2',
  v: '#AD4137',
  c: '#6F9A8D',
  y: '#E9CF95',
}

export function Sprite({ rows, scale = 4, label }: { rows: string[]; scale?: number; label?: string }) {
  const h = rows.length
  const w = rows[0].length
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w * scale}
      height={h * scale}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) =>
          fill[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill[ch]} /> : null,
        ),
      )}
    </svg>
  )
}
