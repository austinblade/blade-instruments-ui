// tokens/tokens.json is the single source of truth. This script writes:
//   src/styles/blade-instruments/tokens.css   brand variables, light + dark, fonts, Tailwind theme
//   registry.json   the "theme" item (colours and fonts for any shadcn project) and
//                   the "standards" item (the whole locked theme, base styles and lint)
// Run with: node scripts/build-tokens.ts
import { readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'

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
    fonts: { family: string; package: string; weight: string; style?: string }[]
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

// Fonts come from Fontsource packages, so any project that installs the
// standards item gets them as npm dependencies rather than copied binaries.
const fontImports = tokens.type.fonts
  .map((f) => `@import '${f.package}/latin-${f.weight}${f.style === 'italic' ? '-italic' : ''}.css';`)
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

// Sizes and their limits: any whole step of the 4px grid, kept in their own
// namespaces so they never widen the spacing scale.
for (let n = 1; n <= tokens.layout.maxSize; n++) {
  const px = `${n * unit}px`
  themeLines.push(
    `  --width-${n}: ${px}; --height-${n}: ${px}; --size-${n}: ${px};` +
      ` --min-width-${n}: ${px}; --min-height-${n}: ${px}; --max-width-${n}: ${px}; --max-height-${n}: ${px};`,
  )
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
${fontImports}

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
writeFileSync('src/styles/blade-instruments/tokens.css', css)

// ---------- cn() ----------
// tailwind-merge has to be told the type styles are font sizes. Otherwise it
// reads text-body as a colour and drops text-ink beside it (or the reverse).
const typeStyles = tokens.type.groups.flatMap((g) => g.styles.map((s) => s.name))
writeFileSync(
  'src/lib/utils.ts',
  `// Generated by scripts/build-tokens.ts from tokens/tokens.json; shipped by the
// "standards" registry item. Don't edit: change the tokens and run pnpm tokens.
import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: ${JSON.stringify(typeStyles).replaceAll('"', "'").replaceAll(',', ', ')} }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`,
)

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
// ---------- registry standards item ----------
// The whole system for a Tailwind 4 project: the locked theme (tokens.css), the
// base and document styles (index.css) and the lint rules that enforce them.
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const version = (name: string) => {
  const v = pkg.dependencies?.[name] ?? pkg.devDependencies?.[name]
  if (!v) throw new Error(`${name} is not in package.json`)
  return `${name}@${v}`
}
const standardsItem = {
  name: 'standards',
  type: 'registry:item',
  title: 'Blade Instruments standards',
  description:
    'The locked Tailwind theme (only the tokens exist), the fonts, the base and document styles, cn() that knows the type styles, and the lint rules that fail on anything off-standard.',
  docs:
    "In your main CSS, after `@import 'tailwindcss';`, add `@import './blade-instruments/index.css';`. " +
    "In eslint.config.js, spread `bladeInstruments` from './eslint.blade-instruments.js' into the config. " +
    'Reinstall this item to update; never edit the files it writes.',
  dependencies: [...new Set(tokens.type.fonts.map((f) => f.package)), 'clsx', 'tailwind-merge', 'tw-animate-css'].map(
    version,
  ),
  devDependencies: ['eslint', '@shadcn/lint', '@typescript-eslint/parser'].map(version),
  files: [
    'src/lib/utils.ts',
    'src/styles/blade-instruments/index.css',
    'src/styles/blade-instruments/tokens.css',
    'eslint.blade-instruments.js',
  ].map((path) => ({ path, type: 'registry:file', target: `~/${path}` })),
}

// ---------- registry site item ----------
// The site chrome every Blade Instruments site shares: header, search, docs
// sidebar and page layout, table of contents, brand, copy helpers. TanStack
// Router projects with src/ and the @/ alias; needs the standards item.
const siteFiles = [
  'src/components/site/brand.tsx',
  'src/components/site/copy.tsx',
  'src/components/site/docs-page.tsx',
  'src/components/site/header.tsx',
  'src/components/site/search.tsx',
  'src/components/site/sidebar.tsx',
  'src/components/site/theme-toggle.tsx',
  'src/components/site/toc.tsx',
  'public/brand/bi-plate-ink.svg',
  'public/brand/bi-plate-paper.svg',
]
const siteItem = {
  name: 'site',
  type: 'registry:item',
  title: 'Blade Instruments site chrome',
  description:
    'Header, ⌘K search, docs sidebar and page layout, table of contents, the plate and wordmark, and copy helpers, for a TanStack Router site.',
  docs:
    'Install the standards item first. Render <Header label="…" search={entries} /> in the root route, inline `themeScript` ' +
    '(from components/site/theme-toggle) in <head>, and wrap documentation pages in <DocsPage>. Reinstall to update.',
  dependencies: ['@tanstack/react-router', 'cmdk', 'radix-ui'].map(version),
  files: siteFiles.map((path) => ({ path, type: 'registry:file', target: `~/${path}` })),
}

// ---------- registry design-review item ----------
// An agent skill for reviewing and finishing UI against the Blade Instruments
// system. references/system.md is generated from tokens/tokens.json and
// content/foundations/*.mdx during pnpm tokens so it stays in sync.
const designReviewItem = {
  name: 'design-review',
  type: 'registry:item',
  title: 'Blade Instruments design review skill',
  description:
    'Agent skill for reviewing and finishing UI against the Blade Instruments system: composition, restraint, UI copy, states, accessibility, 320px reflow and theme parity.',
  docs:
    'Installs the skill at .agents/skills/blade-design-review/ (discovered by Pi, Claude Code, Codex and Cursor). ' +
    'Reinstall this item after design system updates to refresh references/system.md.',
  files: [
    '.agents/skills/blade-design-review/SKILL.md',
    '.agents/skills/blade-design-review/references/system.md',
  ].map((path) => ({ path, type: 'registry:file', target: `~/${path}` })),
}

// ---------- registry component items ----------
// One per file in src/components/ui, documented at /components/<name>. The
// title and description come from the page's frontmatter
// (content/components/<name>.mdx); the dependencies from the file's imports:
// packages become dependencies, other components registry dependencies, and
// @/lib and @/hooks modules ride along as files. Each needs the standards item:
// tokens, the notch and ticker, and cn().
const frontmatter = (path: string) =>
  Object.fromEntries(
    [...(readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1].matchAll(/^(\w+):\s*(.*)$/gm) ?? [])].map(
      ([, key, value]) => [key, value.startsWith('"') ? JSON.parse(value) : value],
    ),
  )
const importsOf = (path: string) => [...readFileSync(path, 'utf8').matchAll(/from '([^']+)'/g)].map((m) => m[1])
const packageOf = (spec: string) => spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/')

// The @/lib and @/hooks files a component needs, following their own relative imports.
const localFiles = (path: string, seen = new Set<string>()): string[] => {
  for (const spec of importsOf(path)) {
    const target = spec.startsWith('@/lib/') || spec.startsWith('@/hooks/')
      ? `src/${spec.slice(2)}.ts`
      : spec.startsWith('./') && path.match(/src\/(lib|hooks)\//)
        ? `${path.slice(0, path.lastIndexOf('/'))}/${spec.slice(2)}.ts`
        : null
    if (!target || target === 'src/lib/utils.ts' || seen.has(target)) continue
    seen.add(target)
    localFiles(target, seen)
  }
  return [...seen]
}

const components = readdirSync('src/components/ui')
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => f.slice(0, -4))
  .sort()
const componentItems = components.map((name) => {
  const path = `src/components/ui/${name}.tsx`
  const page = frontmatter(`content/components/${name}.mdx`)
  const extra = localFiles(path)
  const specs = [path, ...extra].flatMap(importsOf)
  const packages = [...new Set(specs.filter((s) => !s.startsWith('.') && !s.startsWith('@/')).map(packageOf))]
    .filter((p) => p !== 'react')
    .sort()
  const siblings = [...new Set(specs.filter((s) => s.startsWith('@/components/ui/')).map((s) => s.split('/').pop()!))]
  return {
    name,
    type: 'registry:ui',
    title: page.title ?? name,
    description: page.description ?? '',
    docs: `Usage, states and rules: ${registry.homepage}/components/${name}`,
    dependencies: packages.map(version),
    registryDependencies: [
      `${registry.homepage}/r/standards.json`,
      ...siblings.sort().map((s) => `${registry.homepage}/r/${s}.json`),
    ],
    files: [
      { path, type: 'registry:ui' },
      ...extra.map((p) => ({ path: p, type: p.startsWith('src/hooks/') ? 'registry:hook' : 'registry:lib' })),
    ],
  }
})

// Every item is generated, so a removed component leaves the registry; shadcn
// build (next in pnpm tokens) rewrites public/r from scratch.
registry.items = [themeItem, standardsItem, siteItem, designReviewItem, ...componentItems]
rmSync('public/r', { recursive: true, force: true })
writeFileSync(registryPath, JSON.stringify(registry, null, 2) + '\n')

console.log(`tokens: ${tokens.color.tokens.length} colors, ${tokens.type.fonts.length} fonts -> src/styles/blade-instruments/tokens.css, registry.json`)
