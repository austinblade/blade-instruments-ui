import { colorByName } from '@/lib/tokens'

// Sprite fills are fixed brand values (light), except the outline, which follows
// the theme via --pixel-outline so silhouettes hold on dark paper. Bodies keep
// the pale straw the art was drawn in, which highlight still holds; the straw
// token itself darkened to work as a mark and as text.
const light = (name: string) => colorByName[name].value.light
const fill: Record<string, string> = {
  k: 'var(--pixel-outline)',
  p: light('paper'),
  v: light('vermilion'),
  c: light('celadon'),
  y: light('highlight'),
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
