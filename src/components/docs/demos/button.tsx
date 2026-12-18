import type { ReactNode } from 'react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { Bench, Dim, PropsTable, Rules, SizeCards, StateMatrix } from '../spec-sheet'

// The specimens on content/components/button.mdx.

// Stand-ins for your icon set (lucide, in a default shadcn project), with
// square caps like everything else here. The page's examples use them too.
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true">
      {children}
    </svg>
  )
}
export const DownloadIcon = () => (
  <Icon>
    <path d="M8 2v9M4 7l4 4 4-4M3 14h10" />
  </Icon>
)
export const PlusIcon = () => (
  <Icon>
    <path d="M8 3v10M3 8h10" />
  </Icon>
)

type Variant = NonNullable<ButtonProps['variant']>
type Size = NonNullable<ButtonProps['size']>

const variants = ['default', 'outline', 'ghost', 'destructive', 'link'] as const satisfies readonly Variant[]
const labels: Record<(typeof variants)[number], string> = {
  default: 'Save',
  outline: 'Cancel',
  ghost: 'Skip',
  destructive: 'Delete',
  link: 'Details',
}
const states = ['rest', 'hover', 'focus', 'pressed', 'disabled', 'pending'] as const
const stateProps: Record<(typeof states)[number], Partial<ButtonProps> & { 'data-force'?: string }> = {
  rest: {},
  hover: { 'data-force': 'hover' },
  focus: { 'data-force': 'focus' },
  pressed: { 'data-force': 'pressed' },
  disabled: { disabled: true },
  pending: { pending: true },
}

export function ButtonAnatomy() {
  return (
    <Bench
      caption="DEFAULT · DRAWN AT 2×"
      spec={[
        ['HEIGHT', 'h-10', '40'],
        ['PADDING', 'px-4', '16'],
        ['GAP', 'gap-2', '8'],
        ['TYPE', 'text-body', '500'],
        ['ICON', 'size-4', '16'],
        ['BORDER', 'hairline', '1'],
        ['CORNER', 'notch', '4'],
        ['FOCUS', 'ring', '1, +2'],
        ['TARGET', '≥ 32', '2.5.8'],
      ]}
    >
      {/* Widths are the 1x values doubled: padding 32 (w-8), icon 32 (w-8), gap 16 (w-4). */}
      <div className="relative inline-flex flex-col gap-4" aria-hidden="true">
        <div className="flex">
          <span className="w-8" />
          <Dim label="16" className="w-8" />
        </div>
        <div className="relative">
          <Dim vertical label="40" className="absolute top-0 right-full mr-6 h-20" />
          <div className="drawn-2x">
            <Button tabIndex={-1}>
              <DownloadIcon />
              Save
            </Button>
          </div>
          <span className="absolute top-0 right-0 size-2 border border-dashed border-vermilion" />
          <span className="absolute -top-6 right-0 font-pixel text-pixel-label text-vermilion">4 · NOTCH</span>
        </div>
        <div className="flex">
          <Dim below label="16" className="w-8" />
          <span className="w-8" />
          <Dim below label="8" className="w-4" />
        </div>
      </div>
    </Bench>
  )
}

export function ButtonStates() {
  return (
    <StateMatrix
      states={states}
      variants={variants}
      render={(variant, state) => (
        <Button variant={variant} size="sm" {...stateProps[state]}>
          {labels[variant]}
        </Button>
      )}
    />
  )
}

const sizes: { name: Size; icon: Size; tokens: string; use: string }[] = [
  { name: 'sm', icon: 'icon-sm', tokens: '32 · H-8 · PX-3 · TEXT-SMALL', use: 'Toolbars, table rows, dense panels.' },
  { name: 'default', icon: 'icon', tokens: '40 · H-10 · PX-4 · TEXT-BODY', use: 'Forms and dialogs.' },
  { name: 'lg', icon: 'icon-lg', tokens: '48 · H-12 · PX-6 · TEXT-BODY', use: "A page's one call to action." },
]

export function ButtonSizes() {
  return (
    <SizeCards
      sizes={sizes.map(({ name, icon, tokens, use }) => ({
        name,
        tokens,
        use,
        specimen: (
          <>
            <Button size={name}>
              <DownloadIcon />
              Download
            </Button>
            <Button variant="outline" size={icon} aria-label="Add">
              <PlusIcon />
            </Button>
          </>
        ),
      }))}
    />
  )
}

export function ButtonRules() {
  return (
    <Rules
      rules={[
        {
          text: 'One filled button per view. It gets the notch.',
          example: (
            <>
              <Button variant="outline">Cancel</Button>
              <Button>Save changes</Button>
            </>
          ),
        },
        {
          text: 'Say what happens: a verb and its object, in sentence case.',
          example: <Button variant="destructive">Delete project</Button>,
        },
        {
          text: 'Something that goes to a page is a link, not a button.',
          example: (
            <Button variant="link" asChild>
              <a href="#api">View details</a>
            </Button>
          ),
        },
        {
          text: 'Icon-only buttons need an aria-label. Lint fails without one.',
          example: (
            <>
              <Button variant="ghost" size="icon" aria-label="Add">
                <PlusIcon />
              </Button>
              <Button variant="outline" size="icon" aria-label="Add">
                <PlusIcon />
              </Button>
            </>
          ),
        },
      ]}
    />
  )
}

export function ButtonApi() {
  return (
    <PropsTable
      props={[
        {
          name: 'variant',
          options: ['default', 'outline', 'ghost', 'destructive', 'link', 'secondary'],
          default: 'default',
          description: 'How much the action asks for. secondary is outline, kept so ported shadcn components compile.',
        },
        {
          name: 'size',
          options: ['sm', 'default', 'lg', 'icon-sm', 'icon', 'icon-lg'],
          default: 'default',
          description: '32, 40 or 48px tall. Icon sizes are square and need an aria-label.',
        },
        {
          name: 'pending',
          options: ['boolean'],
          default: 'false',
          description: 'Shows the ticker in place of the leading icon, or over the label. Sets aria-busy and ignores clicks; keeps its colour and width.',
        },
        {
          name: 'asChild',
          options: ['boolean'],
          default: 'false',
          description: 'Styles its child instead, usually a link.',
        },
        {
          name: 'type',
          options: ['button', 'submit', 'reset'],
          default: 'button',
          description: 'Submits a form only when asked to.',
        },
        {
          name: 'aria-disabled',
          options: ['boolean'],
          description: 'Disabled but still focusable, so the reason can be found. Clicks are ignored, even with asChild.',
        },
      ]}
    />
  )
}
