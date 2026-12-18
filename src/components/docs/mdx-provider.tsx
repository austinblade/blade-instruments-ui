import type { MDXComponents } from 'mdx/types'
import * as specimens from '@/components/foundations/specimens'
import * as specSheet from './spec-sheet'

// What every MDX page can use without importing it: the foundations'
// specimens, the spec-sheet parts, every component in src/components/ui, and
// each component page's demos (src/components/docs/demos/<name>.tsx).
const modules = import.meta.glob<Record<string, unknown>>(['../ui/*.tsx', './demos/*.tsx'], { eager: true })

const components: MDXComponents = Object.assign(
  {},
  specimens,
  specSheet,
  ...Object.values(modules).map((m) =>
    Object.fromEntries(Object.entries(m).filter(([name]) => /^[A-Z]/.test(name))),
  ),
)

export function useMDXComponents(): MDXComponents {
  return components
}
