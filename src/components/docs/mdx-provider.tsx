import type { MDXComponents } from 'mdx/types'
import * as specimens from '@/components/foundations/specimens'
import * as sheet from './sheet'
import * as button from './button'
import { Button } from '@/components/ui/button'

// What every MDX page can use without importing it: the foundations'
// specimens, the spec-sheet parts, and each component's specimens and itself.
const components: MDXComponents = {
  ...specimens,
  ...sheet,
  ...button,
  Button,
}

export function useMDXComponents(): MDXComponents {
  return components
}
