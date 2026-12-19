import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const latestVariants = cva('', {
  variants: {
    tone: {
      success: 'bg-celadon',
      warning: 'bg-straw',
      info: 'bg-indigo',
      destructive: 'bg-destructive',
    },
  },
})

// A bar's height is its share of the top, snapped to sixteenths: at the default
// h-4 that is one pixel a step, so a bar always lands on the pixel grid. The
// classes are written out because Tailwind only generates what it can read.
const STEPS = [
  'h-1/16',
  'h-2/16',
  'h-3/16',
  'h-4/16',
  'h-5/16',
  'h-6/16',
  'h-7/16',
  'h-8/16',
  'h-9/16',
  'h-10/16',
  'h-11/16',
  'h-12/16',
  'h-13/16',
  'h-14/16',
  'h-15/16',
  'h-full',
] as const

/**
 * A row of bars, oldest first, scaled from zero to `max`, so a fall reads as a
 * fall rather than as a change of scale. A zero is a hairline on the baseline,
 * not a missing bar; `tone` colours the newest bar from the status family.
 */
function Sparkline({
  values,
  max,
  tone,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<'span'>, 'children'> &
  VariantProps<typeof latestVariants> & {
    /** Oldest first. */
    values: number[]
    /** The value a full-height bar stands for; the largest value when unset. */
    max?: number
    /** What the bars say, read out in place of them; without one they are decoration. */
    label?: string
  }) {
  const top = max ?? Math.max(0, ...values)
  return (
    <span
      data-slot="sparkline"
      data-tone={tone ?? undefined}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      className={cn('inline-flex h-4 items-end gap-px', className)}
      {...props}
    >
      {values.map((value, i) => {
        const latest = i === values.length - 1
        // Any value above zero shows at least one step.
        const step = Math.max(1, Math.round(Math.min(1, value / top) * STEPS.length))
        return value > 0 && top > 0 ? (
          <span
            // Bars have no identity beyond their place.
            key={i}
            data-slot="sparkline-bar"
            className={cn('w-1 bg-graphite', STEPS[step - 1], latest && latestVariants({ tone }))}
          />
        ) : (
          <span key={i} data-slot="sparkline-bar" className="h-px w-1 bg-border" />
        )
      })}
    </span>
  )
}

export { Sparkline }
