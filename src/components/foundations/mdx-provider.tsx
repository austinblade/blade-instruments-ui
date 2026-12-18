import type { MDXComponents } from 'mdx/types'
import * as specimens from './specimens'

const components: MDXComponents = {
  ...specimens,
}

export function useMDXComponents(): MDXComponents {
  return components
}
