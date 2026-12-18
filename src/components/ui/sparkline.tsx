import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const latestVariants = cva('', {
  variants: {
    tone: {
      success: 'bg-success',
      warning: 'bg-warning',
      info: 'bg-info',
      destructive: 'bg-destructive',
    },
  },
})

/**
 * A row of bars, oldest first, scaled from zero to `max` — so a fall reads as a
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
        return value > 0 && top > 0 ? (
          <span
            // Bars have no identity beyond their place.
            key={i}
            data-slot="sparkline-bar"
            className={cn('w-1 rounded-xs bg-foreground/50', latest && latestVariants({ tone }))}
            // A bar's height is its value; no class can say that.
            style={{ height: `${Math.max(8, Math.min(1, value / top) * 100)}%` }}
          />
        ) : (
          <span key={i} data-slot="sparkline-bar" className="h-px w-1 bg-border" />
        )
      })}
    </span>
  )
}

export { Sparkline }
