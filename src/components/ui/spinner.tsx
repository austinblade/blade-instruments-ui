import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Loader2Icon } from 'lucide-react'

const spinnerVariants = cva('size-4 animate-spin', {
  variants: {
    tone: {
      success: 'text-success',
      warning: 'text-warning',
      info: 'text-info',
      destructive: 'text-destructive',
    },
  },
})

function Spinner({ className, tone, ...props }: React.ComponentProps<'svg'> & VariantProps<typeof spinnerVariants>) {
  return (
    <Loader2Icon
      data-slot="spinner"
      data-tone={tone ?? undefined}
      role="status"
      aria-label="Loading"
      className={cn(spinnerVariants({ tone }), className)}
      {...props}
    />
  )
}

export { Spinner }
