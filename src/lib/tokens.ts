import raw from '~/tokens/tokens.json'

export type ColorToken = { name: string; value: { light: string; dark: string }; usage: string }
export type TypeStyle = {
  name: string
  fontSize: string
  lineHeight: string
  fontWeight: number
  letterSpacing?: string
  sample?: string
  usage?: string
}

export const tokens = raw as unknown as {
  color: { tokens: ColorToken[] }
  type: {
    families: Record<string, string>
    groups: { name: string; family: string; styles: TypeStyle[] }[]
  }
  spacing: { tokens: { name: string; value: string; usage: string }[] }
  shape: { tokens: { name: string; value: string; usage: string }[] }
  layout: {
    minWidth: { value: string; usage: string }
    breakpoints: { name: string; value: string; usage: string }[]
  }
}

export const colorByName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t]))

function luminance(hex: string) {
  const h = hex.replace('#', '')
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  const l = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]
}

export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
