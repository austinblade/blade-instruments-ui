import type { NavSection } from '@/components/site/sidebar'
import type { SearchEntry } from '@/components/site/search'
import index from '@/generated/search-index.json'

// The one place the public URL lives. Set SITE_URL when the domain is decided.
export const SITE_URL = 'https://ui.bladeinstruments.com'
export const REPO_URL = 'https://github.com/austinblade/blade-instruments-ui'

export type NavItem = { slug: string; title: string; description: string }

export const foundations: NavItem[] = [
  { slug: 'principles', title: 'Principles', description: 'The five checks every decision passes.' },
  { slug: 'voice', title: 'Voice', description: 'How Blade Instruments writes.' },
  { slug: 'color', title: 'Color', description: 'Paper, ink, and a few calm accents.' },
  { slug: 'type', title: 'Type', description: 'Four faces, one job each.' },
  { slug: 'space-and-shape', title: 'Space and shape', description: 'The 4px grid, hairlines, and the notch.' },
  { slug: 'mark', title: 'Mark', description: 'The wordmark and the BI plate.' },
  { slug: 'cast', title: 'Cast', description: 'Pixel animals who work in the workshop.' },
]

const href = (slug: string) => `/foundations/${slug}`

export const sections: NavSection[] = [
  { label: 'FOUNDATIONS', items: foundations.map((f) => ({ href: href(f.slug), title: f.title })) },
  { label: 'COMPONENTS', items: [] },
]

export const searchEntries: SearchEntry[] = index.map((p) => ({ ...p, href: href(p.slug) }))
