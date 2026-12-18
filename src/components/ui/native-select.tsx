import * as React from 'react'
import { cn } from '@/lib/utils'
import { ChevronDownIcon } from 'lucide-react'

// The platform <select>, drawn as Input: same edge, same heights as Button's sm
// and default. Docs: ui.bladeinstruments.com/components/native-select
type NativeSelectProps = Omit<React.ComponentProps<'select'>, 'size'> & {
  size?: 'sm' | 'default'
}

function NativeSelect({ className, size = 'default', ...props }: NativeSelectProps) {
  return (
    <div
      className={cn('group/native-select relative w-fit', className)}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          'w-full min-w-0 appearance-none border border-graphite bg-background pr-8 pl-3 text-foreground outline-offset-2 transition-colors',
          'hover:border-ink focus-visible:outline focus-visible:outline-ring aria-invalid:border-destructive',
          'data-[size=default]:h-10 data-[size=default]:text-body data-[size=sm]:h-8 data-[size=sm]:text-small',
          'disabled:cursor-not-allowed disabled:border-rule disabled:bg-paper-well disabled:text-graphite',
        )}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground select-none"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}

// Options are drawn by the OS, so they take the page's colours.
function NativeSelectOption({ className, ...props }: React.ComponentProps<'option'>) {
  return <option data-slot="native-select-option" className={cn('bg-popover text-popover-foreground', className)} {...props} />
}

function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<'optgroup'>) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn('bg-popover text-popover-foreground', className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
