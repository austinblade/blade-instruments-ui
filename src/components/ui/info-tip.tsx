import * as React from 'react'
import { InfoIcon } from 'lucide-react'
import { Popover as PopoverPrimitive } from 'radix-ui'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** How long a pointer rests on the icon before the explanation peeks. */
const PEEK_DELAY = 300
/** How long the explanation survives the pointer leaving, so it can cross the
 *  gap between the icon and the bubble without the bubble closing under it. */
const LEAVE_GRACE = 150

type TipState = 'closed' | 'peek' | 'pinned'

/** driver-ds's popover skin, shared by both placements. */
const BUBBLE =
  'rounded-lg bg-popover p-3 text-xs leading-relaxed text-popover-foreground shadow-md ring-1 ring-foreground/10'

/**
 * The explanation behind a label, answering both ways a person reaches for it.
 *
 * **Hover or focus peeks**: after a short rest the bubble opens, and it stays
 * while the pointer is on the icon *or the bubble*, so moving toward the text
 * to read it never closes it. **Click or tap pins**: a pinned bubble stays until
 * a second click, Escape or a click outside. Touch has no hover, so there a tap
 * is the whole interaction. The state is on the trigger as `data-state`
 * (`closed`, `peek`, `pinned`).
 *
 * `placement="row"` hangs the bubble under the nearest positioned ancestor —
 * a field's head row — stretched edge to edge. Its width is the row's, so it
 * holds a paragraph in a rail-width column with no measuring and can never
 * overflow it; it floats over the control below rather than pushing it down.
 * `placement="inline"` is for an icon sitting in prose or a heading, where no
 * row exists: the bubble floats beside the icon, in a portal.
 */
function InfoTip({
  label,
  placement = 'row',
  className,
  children,
  ...props
}: Omit<React.ComponentProps<'button'>, 'children'> & {
  /** What is being explained; names the button "What <label> is for" unless
   *  an `aria-label` is given. */
  label: string
  placement?: 'row' | 'inline'
  children: React.ReactNode
}) {
  const id = React.useId()
  const [state, setState] = React.useState<TipState>('closed')
  const trigger = React.useRef<HTMLButtonElement>(null)
  const bubble = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const open = state !== 'closed'

  const clear = () => clearTimeout(timer.current)
  const later = (ms: number, next: () => void) => {
    clear()
    timer.current = setTimeout(next, ms)
  }
  const peek = () => setState((s) => (s === 'closed' ? 'peek' : s))
  const unpeek = () => setState((s) => (s === 'peek' ? 'closed' : s))
  React.useEffect(() => clear, [])

  // Escape and a click outside close it however it was opened.
  React.useEffect(() => {
    if (!open) return
    const inside = (target: EventTarget | null) =>
      target instanceof Node && (trigger.current?.contains(target) || bubble.current?.contains(target))
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setState('closed')
    }
    const onDown = (e: PointerEvent) => {
      if (!inside(e.target)) setState('closed')
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  // Touch fires pointer events too; only a real hover may peek.
  const hover = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== 'touch') later(open ? 0 : PEEK_DELAY, peek)
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== 'touch') later(LEAVE_GRACE, unpeek)
    },
  }

  const button = (
    <Button
      ref={trigger}
      type="button"
      variant="ghost"
      size="icon-sm"
      data-slot="info-tip"
      data-placement={placement}
      data-state={state}
      // Named after what it explains, so the button is distinguishable in a
      // form where every row has one.
      aria-label={`What ${label} is for`}
      aria-expanded={open}
      aria-controls={open ? id : undefined}
      className={cn('text-muted-foreground', placement === 'inline' && 'size-4 rounded-full align-middle', className)}
      {...props}
      {...hover}
      onFocus={(e) => {
        props.onFocus?.(e)
        peek()
      }}
      onBlur={(e) => {
        props.onBlur?.(e)
        if (!bubble.current?.contains(e.relatedTarget)) unpeek()
      }}
      onClick={(e) => {
        props.onClick?.(e)
        clear()
        setState((s) => (s === 'pinned' ? 'closed' : 'pinned'))
      }}
    >
      <InfoIcon size={13} strokeWidth={1.75} aria-hidden="true" />
    </Button>
  )

  const content = {
    ref: bubble,
    id,
    role: 'note',
    'data-slot': 'info-tip-bubble',
    'data-state': state,
    ...hover,
  }

  if (placement === 'row') {
    return (
      <>
        {button}
        {open ? (
          <div {...content} className={cn(BUBBLE, 'absolute top-full right-0 left-0 z-3 mt-1')}>
            {children}
          </div>
        ) : null}
      </>
    )
  }

  // Radix only places the bubble; opening and closing stay with the state
  // above, so both placements behave the same.
  return (
    <PopoverPrimitive.Root open={open}>
      <PopoverPrimitive.Anchor asChild>{button}</PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          {...content}
          align="start"
          sideOffset={4}
          className={cn(BUBBLE, 'z-50 w-80')}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { InfoTip }
