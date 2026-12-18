import * as React from 'react'
import { cn } from '@/lib/utils'
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui'

// Corners are square here too, so a radio is told from a checkbox by what fills
// it: a checkbox fills with ink, a radio keeps its paper and shows an 8px
// square at the centre. Docs: ui.bladeinstruments.com/components/radio-group
function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn('grid w-full gap-2', className)} {...props} />
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'group/radio-group-item peer relative flex size-4 shrink-0 items-center justify-center border border-graphite bg-background outline-offset-2 transition-colors',
        'after:absolute after:-inset-1 hover:border-ink focus-visible:outline focus-visible:outline-ring',
        'data-[state=checked]:border-primary aria-invalid:border-destructive',
        'disabled:cursor-not-allowed disabled:border-rule disabled:bg-paper-well disabled:data-[state=checked]:border-rule',
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-2 bg-primary group-disabled/radio-group-item:bg-graphite"
      />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
