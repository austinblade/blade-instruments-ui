// Reads content/<section>/<slug>.mdx, in the order content/sections.json gives,
// and writes:
//   src/generated/search-index.json   every page in order: its section, title,
//                                     description and headings. The site's nav,
//                                     routes and ⌘K search all read it.
//   public/llms.txt                   the system as plain text for AI tools
// Run with: node scripts/build-content-index.ts
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const sections: Record<string, string[]> = JSON.parse(readFileSync('content/sections.json', 'utf8'))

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

  const plain = body
    .replace(/^import .*$/gm, '')
    .replace(/<[A-Z][\s\S]*?\/>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  llms.push(`## ${meta.title ?? slug}`, '', meta.description ?? '', '', plain, '')
}

llms.push('## Tokens', '', 'The full token set is in tokens/tokens.json in the repository.', '')

mkdirSync('src/generated', { recursive: true })
writeFileSync('src/generated/search-index.json', JSON.stringify(pages, null, 2) + '\n')
writeFileSync('public/llms.txt', llms.join('\n'))
console.log(`content: ${pages.length} pages -> src/generated/search-index.json, public/llms.txt`)
