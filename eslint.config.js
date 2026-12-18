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
    // forms
    'src/components/ui/input.tsx',
    'src/components/ui/textarea.tsx',
    'src/components/ui/label.tsx',
    'src/components/ui/field.tsx',
    'src/components/ui/input-group.tsx',
    'src/components/ui/input-otp.tsx',
    'src/components/ui/checkbox.tsx',
    'src/components/ui/radio-group.tsx',
    'src/components/ui/switch.tsx',
    'src/components/ui/slider.tsx',
    'src/components/ui/native-select.tsx',
    'src/components/ui/select.tsx',
    'src/components/ui/combobox.tsx',
    'src/components/ui/setting-row.tsx',
    'src/components/ui/calendar.tsx',

    // overlays
    'src/components/ui/dialog.tsx',
    'src/components/ui/alert-dialog.tsx',
    'src/components/ui/sheet.tsx',
    'src/components/ui/drawer.tsx',
    'src/components/ui/popover.tsx',
    'src/components/ui/hover-card.tsx',
    'src/components/ui/tooltip.tsx',
    'src/components/ui/info-tip.tsx',
    'src/components/ui/dropdown-menu.tsx',
    'src/components/ui/context-menu.tsx',
    'src/components/ui/menubar.tsx',
    'src/components/ui/command.tsx',
    'src/components/ui/sonner.tsx',

    // display
    'src/components/ui/badge.tsx',
    'src/components/ui/alert.tsx',
    'src/components/ui/avatar.tsx',
    'src/components/ui/card.tsx',
    'src/components/ui/empty.tsx',
    'src/components/ui/item.tsx',
    'src/components/ui/kbd.tsx',
    'src/components/ui/separator.tsx',
    'src/components/ui/skeleton.tsx',
    'src/components/ui/spinner.tsx',
    'src/components/ui/progress.tsx',
    'src/components/ui/table.tsx',
    'src/components/ui/aspect-ratio.tsx',
    'src/components/ui/marker.tsx',
    'src/components/ui/sparkline.tsx',
    'src/components/ui/chart.tsx',

    // navigation
    'src/components/ui/accordion.tsx',
    'src/components/ui/collapsible.tsx',
    'src/components/ui/tabs.tsx',
    'src/components/ui/breadcrumb.tsx',
    'src/components/ui/pagination.tsx',
    'src/components/ui/navigation-menu.tsx',
    'src/components/ui/scroll-area.tsx',
    'src/components/ui/resizable.tsx',
    'src/components/ui/toggle.tsx',
    'src/components/ui/toggle-group.tsx',
    'src/components/ui/button-group.tsx',
    'src/components/ui/carousel.tsx',
    'src/components/ui/direction.tsx',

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
