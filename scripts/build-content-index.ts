// Reads content/<section>/<slug>.mdx, in the order content/sections.json gives,
// and writes:
//   src/generated/search-index.json   every page in order: its section, title,
//                                     description and headings. The site's nav,
//                                     routes and ⌘K search all read it.
//   public/llms.txt                   the system as plain text for AI tools
//   .agents/skills/blade-design-review/references/system.md
//                                     compact system reference shipped with the
//                                     design-review registry item
// Run with: node scripts/build-content-index.ts
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const sections: Record<string, string[]> = JSON.parse(readFileSync('content/sections.json', 'utf8'))
const tokens = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'))

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')

type Entry = { section: string; slug: string; title: string; description: string; headings: { id: string; text: string }[] }
const pages: Entry[] = []
const llms: string[] = [
  '# Blade Instruments',
  '',
  '> Small, sharp tools and notes from the workbench. The Blade Instruments design system: principles, voice, color, type, space and shape, mark, and cast, and the components built on them.',
  '',
]

const stripMdx = (body: string) =>
  body
    .replace(/^import .*$/gm, '')
    .replace(/<[A-Z][\s\S]*?\/>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const foundationsPlain: Record<string, string> = {}

for (const [section, slugs] of Object.entries(sections)) for (const slug of slugs) {
  const raw = readFileSync(`content/${section}/${slug}.mdx`, 'utf8')
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(raw)
  const meta: Record<string, string> = {}
  for (const line of (fm?.[1] ?? '').split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line)
    if (m) meta[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
  }
  const body = fm ? raw.slice(fm[0].length) : raw
  const headings = [...body.matchAll(/^##\s+(.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1].trim() }))
  pages.push({ section, slug, title: meta.title ?? slug, description: meta.description ?? '', headings })

  const plain = stripMdx(body)
  if (section === 'foundations') foundationsPlain[slug] = plain
  llms.push(`## ${meta.title ?? slug}`, '', meta.description ?? '', '', plain, '')
}

llms.push('## Tokens', '', 'The full token set is in tokens/tokens.json in the repository.', '')

// Extract the five principles rendered by <Principles /> so references/system.md
// stays single-source with src/components/foundations/specimens.tsx.
const specimensSrc = readFileSync('src/components/foundations/specimens.tsx', 'utf8')
const principlesBlock = /const principles = \[([\s\S]*?)\n\]/.exec(specimensSrc)?.[1] ?? ''
const principleItems = [...principlesBlock.matchAll(/\[\s*'([^']+)'\s*,\s*'([^']+)'\s*\]/g)].map(
  ([, title, body], i) => `${i + 1}. **${title}** — ${body}`,
)

const toSubsections = (md: string) =>
  md
    .replace(/^## /gm, '### ')
    // Drop headings whose body was only a stripped JSX specimen.
    .replace(/^### [^\n]+\n+(?=### |$)/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const systemRef: string[] = [
  '<!-- Generated from tokens/tokens.json and content/foundations/*.mdx by pnpm tokens. Do not edit directly. -->',
  '# Blade Instruments design system reference',
  '',
  '## Principles',
  '',
  ...(foundationsPlain.principles
    ? [toSubsections(foundationsPlain.principles.replace('## The five', `## The five\n\n${principleItems.join('\n')}`))]
    : []),
  '',
  '## Voice',
  '',
  toSubsections(foundationsPlain.voice ?? ''),
  '',
  '## Color',
  '',
  toSubsections(foundationsPlain.color ?? ''),
  '',
  '### Color tokens',
  '',
  '| Token | Light | Dark | Usage |',
  '|---|---|---|---|',
  ...tokens.color.tokens.map(
    (t: { name: string; value: { light: string; dark: string }; usage: string }) =>
      `| \`${t.name}\` | \`${t.value.light}\` | \`${t.value.dark}\` | ${t.usage} |`,
  ),
  '',
  '## Type',
  '',
  toSubsections(foundationsPlain.type ?? ''),
  '',
  '### Type styles',
  '',
  '| Style | Size / Line | Weight | Usage |',
  '|---|---|---|---|',
  ...tokens.type.groups.flatMap(
    (g: { styles: { name: string; fontSize: string; lineHeight: string; fontWeight: number; usage: string }[] }) =>
      g.styles.map(
        (s) => `| \`text-${s.name}\` | ${s.fontSize} / ${s.lineHeight} | ${s.fontWeight} | ${s.usage} |`,
      ),
  ),
  '',
  '## Space and shape',
  '',
  toSubsections(foundationsPlain['space-and-shape'] ?? ''),
  '',
  '### Layout measures & breakpoints',
  '',
  `- **Minimum width:** \`${tokens.layout.minWidth.value}\` — ${tokens.layout.minWidth.usage}`,
  ...tokens.layout.breakpoints.map(
    (b: { name: string; value: string; usage: string }) => `- **\`${b.name}:\`** \`${b.value}\` — ${b.usage}`,
  ),
  ...tokens.layout.measures.map(
    (m: { name: string; value: string; usage: string }) => `- **\`max-w-${m.name}\`** \`${m.value}\` — ${m.usage}`,
  ),
  ...tokens.shape.tokens.map(
    (s: { name: string; value: string; usage: string }) => `- **\`${s.name}\`** \`${s.value}\` — ${s.usage}`,
  ),
  '',
]

mkdirSync('src/generated', { recursive: true })
mkdirSync('.agents/skills/blade-design-review/references', { recursive: true })
writeFileSync('src/generated/search-index.json', JSON.stringify(pages, null, 2) + '\n')
writeFileSync('public/llms.txt', llms.join('\n'))
writeFileSync('.agents/skills/blade-design-review/references/system.md', systemRef.join('\n'))
console.log(
  `content: ${pages.length} pages -> src/generated/search-index.json, public/llms.txt, .agents/skills/blade-design-review/references/system.md`,
)
