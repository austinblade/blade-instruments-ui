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
  // PORTING: driver-ds components copied in but not yet held to the standards.
  // Each group's files leave this list as they're ported; when it's empty,
  // delete this block. Nothing here ships until then.
  globalIgnores([
    // conversation
    'src/components/ui/data-table.tsx',
    'src/components/ui/attachment.tsx',
    'src/components/ui/bubble.tsx',
    'src/components/ui/message.tsx',
    'src/components/ui/message-scroller.tsx',
    'src/components/ui/questionnaire.tsx',

    // shell
    'src/components/ui/sidebar.tsx',
    'src/components/ui/activity-bar.tsx',
    'src/components/ui/side-panel.tsx',
    'src/components/ui/workbench.tsx',
    'src/components/ui/diff-view.tsx',
  ]),
])
