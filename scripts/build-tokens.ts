// tokens/tokens.json is the single source of truth. This script writes:
//   src/styles/tokens.css   brand variables, light + dark, fonts, Tailwind theme
//   registry.json           the "theme" item, so any project can install the brand
// Run with: node scripts/build-tokens.ts
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { basename } from 'node:path'

type ColorToken = { name: string; value: { light: string; dark: string }; usage: string }
type Token = { name: string; value: string; usage: string }
type Style = {
  name: string
  fontSize: string
  lineHeight: string
  fontWeight: number
  letterSpacing?: string
}
type Tokens = {
  name: string
  color: { tokens: ColorToken[] }
  type: {
    fonts: { family: string; file: string; weight: string; style?: string }[]
    families: Record<string, string>
    groups: { name: string; family: string; styles: Style[] }[]
  }
  spacing: { tokens: Token[] }
  tracking: { tokens: Token[] }
  layout: { maxSize: number; minWidth: { value: string }; breakpoints: Token[]; bars: Token[]; measures: Token[] }
  radius: { tokens: Token[] }
  shape: { tokens: Token[] }
}

const tokens: Tokens = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'))
const color = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t.value]))
const shape = Object.fromEntries(tokens.shape.tokens.map((t) => [t.name, t.value]))

// shadcn semantic variables -> brand tokens. Ink is primary; vermilion is the
// separate "signal" role for the single loudest action on a page.
const shadcnMap: Record<string, string> = {
  background: 'paper',
  foreground: 'ink',
  card: 'paper',
  'card-foreground': 'ink',
  popover: 'paper',
  'popover-foreground': 'ink',
  primary: 'ink',
  'primary-foreground': 'paper',
  secondary: 'paper-well',
  'secondary-foreground': 'ink',
  muted: 'paper-well',
  'muted-foreground': 'graphite',
  accent: 'paper-well',
  'accent-foreground': 'ink',
  destructive: 'vermilion',
  signal: 'vermilion',
  'signal-foreground': 'paper',
  border: 'rule',
  input: 'rule',
  ring: 'indigo',
  'chart-1': 'celadon',
  'chart-2': 'straw',
  'chart-3': 'vermilion',
  'chart-4': 'indigo',
  'chart-5': 'rose',
  sidebar: 'paper',
  'sidebar-foreground': 'ink',
  'sidebar-primary': 'ink',
  'sidebar-primary-foreground': 'paper',
  'sidebar-accent': 'paper-well',
  'sidebar-accent-foreground': 'ink',
  'sidebar-border': 'rule',
  'sidebar-ring': 'indigo',
}

const fontFamilyKey: Record<string, string> = {}
for (const g of tokens.type.groups) fontFamilyKey[g.name] = g.family

// ---------- tokens.css ----------
const header = `/* ${tokens.name} — generated from tokens/tokens.json by scripts/build-tokens.ts. Do not edit. */\n`

const fontFaces = tokens.type.fonts
  .map(
    (f) =>
      `@font-face {\n  font-family: "${f.family}";\n  src: url("/fonts/${basename(f.file)}") format("woff2");\n  font-weight: ${f.weight};\n  font-style: ${f.style ?? 'normal'};\n  font-display: swap;\n}`,
  )
  .join('\n')

// The theme is the standard. Tailwind's default scales are reset, so a class
// outside tokens.json (p-10, text-xl, rounded-md, bg-red-500) generates no CSS,
// and `no-unknown-classes` in eslint.config.js fails on it.
const themeLines: string[] = [
  '  --spacing: initial;',
  '  --spacing-*: initial;',
  '  --color-*: initial;',
  '  --text-*: initial;',
  '  --font-weight-*: initial;',
  '  --tracking-*: initial;',
  '  --leading-*: initial;',
  '  --radius-*: initial;',
  '  --shadow-*: initial;',
  '  --inset-shadow-*: initial;',
  '  --drop-shadow-*: initial;',
  '  --text-shadow-*: initial;',
  '  --container-*: initial;',
  '  --breakpoint-*: initial;',
  '',
]
for (const [key, stack] of Object.entries(tokens.type.families)) themeLines.push(`  --font-${key}: ${stack};`)
// Weights: 400 and 500 only (see the Type page).
themeLines.push('  --font-weight-normal: 400;', '  --font-weight-medium: 500;')
for (const t of tokens.tracking.tokens) themeLines.push(`  --tracking-${t.name}: ${t.value};`)
for (const g of tokens.type.groups) {
  for (const s of g.styles) {
    themeLines.push(`  --text-${s.name}: ${s.fontSize};`)
    themeLines.push(`  --text-${s.name}--line-height: ${s.lineHeight};`)
    themeLines.push(`  --text-${s.name}--font-weight: ${s.fontWeight};`)
    if (s.letterSpacing) themeLines.push(`  --text-${s.name}--letter-spacing: ${s.letterSpacing};`)
  }
}
themeLines.push('  --radius: 0px;')

// Spacing: only the scale, keyed the way Tailwind numbers it (px / 4), so p-4 is
// still 16px and p-16 still 64px, but p-5 and p-10 do not exist. 0 and the
// hairline are always available.
const unit = 4
const step = (px: string) => {
  const n = parseFloat(px)
  if (n % unit) throw new Error(`spacing ${px} is off the ${unit}px grid`)
  return n / unit
}
themeLines.push('  --spacing-0: 0px;', '  --spacing-px: 1px;')
for (const t of tokens.spacing.tokens) themeLines.push(`  --spacing-${step(t.value)}: ${t.value};`)

// Sizes: any whole step of the 4px grid, kept in their own namespaces so they
// never widen the spacing scale.
for (let n = 1; n <= tokens.layout.maxSize; n++) {
  const px = `${n * unit}px`
  themeLines.push(`  --width-${n}: ${px}; --height-${n}: ${px}; --size-${n}: ${px};`)
}
// Bars: fixed chrome whose height other things offset from (h-header, top-header).
for (const b of tokens.layout.bars) themeLines.push(`  --height-${b.name}: ${b.value}; --inset-${b.name}: ${b.value};`)
for (const m of tokens.layout.measures) themeLines.push(`  --container-${m.name}: ${m.value};`)
// Breakpoints: mobile-first min-widths, all in px so Tailwind can order them.
for (const b of tokens.layout.breakpoints) {
  if (!b.value.endsWith('px')) throw new Error(`breakpoint ${b.name} must be in px`)
  themeLines.push(`  --breakpoint-${b.name}: ${b.value};`)
}
for (const name of Object.keys(color)) themeLines.push(`  --color-${name}: var(--${name});`)
for (const name of Object.keys(shadcnMap)) themeLines.push(`  --color-${name}: var(--${name});`)

const varsFor = (mode: 'light' | 'dark') =>
  [
    ...tokens.color.tokens.map((t) => `  --${t.name}: ${t.value[mode]};`),
    ...Object.entries(shadcnMap).map(([k, v]) => `  --${k}: var(--${v});`),
  ].join('\n')

const shapeVars = [
  ...tokens.spacing.tokens.map((t) => `  --${t.name}: ${t.value};`),
  ...tokens.shape.tokens.map((t) => `  --${t.name}: ${t.value};`),
].join('\n')

const css = `${header}
${fontFaces}

@theme inline {
${themeLines.join('\n')}
}

:root {
  color-scheme: light;
${varsFor('light')}
${shapeVars}
}

.dark {
  color-scheme: dark;
${varsFor('dark')}
}
`
writeFileSync('src/styles/tokens.css', css)

// ---------- registry theme item ----------
const hexVars = (mode: 'light' | 'dark') => {
  const out: Record<string, string> = {}
  for (const t of tokens.color.tokens) out[t.name] = t.value[mode]
  for (const [k, v] of Object.entries(shadcnMap)) out[k] = color[v][mode]
  return out
}
const themeItem = {
  name: 'theme',
  type: 'registry:theme',
  title: 'Blade Instruments theme',
  description:
    'The Blade Instruments palette, type stacks and shape for shadcn: paper, ink and calm accents, light and dark, no rounded corners.',
  docs: 'Fonts are not installed by the theme. Add Instrument Sans, Newsreader, JetBrains Mono and Departure Mono (all OFL), for example with @fontsource.',
  cssVars: {
    theme: {
      ...Object.fromEntries(Object.entries(tokens.type.families).map(([k, v]) => [`font-${k}`, v])),
      radius: '0px',
      notch: shape['notch'],
    },
    light: hexVars('light'),
    dark: hexVars('dark'),
  },
}

const registryPath = 'registry.json'
const registry = existsSync(registryPath)
  ? JSON.parse(readFileSync(registryPath, 'utf8'))
  : { $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'blade-instruments', homepage: '', items: [] }
registry.items = [themeItem, ...registry.items.filter((i: { name: string }) => i.name !== 'theme')]
writeFileSync(registryPath, JSON.stringify(registry, null, 2) + '\n')

console.log(`tokens: ${tokens.color.tokens.length} colors, ${tokens.type.fonts.length} fonts -> src/styles/tokens.css, registry.json`)
