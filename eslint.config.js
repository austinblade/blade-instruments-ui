import { defineConfig, globalIgnores } from 'eslint/config'
import { bladeInstruments } from './eslint.blade-instruments.js'

export default defineConfig([
  globalIgnores(['dist', '.cloudflare', '.wrangler', 'src/routeTree.gen.ts']),
  ...bladeInstruments,
  {
    // The Foundations specimens render the tokens themselves: a swatch's
    // background is the token's value, a type sample's size is the style's size.
    // They read those values from tokens.json, so inline styles are the honest
    // way to draw them.
    files: ['src/components/foundations/specimens.tsx'],
    rules: { 'shadcn/no-inline-styles': 'off' },
  },
])
