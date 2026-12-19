import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// The system has one loading mark: the ticker, three 4px squares lit in turn,
// which is also what a pending Button shows. It is drawn in currentColor in a
// 16px box, the size of an icon, so it sits where an icon would. A tone colours
// it from the status family.
const spinnerVariants = cva('ticker size-4 items-center', {
  variants: {
    tone: {
      success: 'text-celadon',
      warning: 'text-ochre',
      info: 'text-indigo',
      destructive: 'text-destructive',
    },
  },
})

function Spinner({
  className,
  tone,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof spinnerVariants>) {
  return (
    <span
      data-slot="spinner"
      data-tone={tone ?? undefined}
      role="status"
      aria-label="Loading"
      className={cn(spinnerVariants({ tone }), className)}
      {...props}
    >
      <span />
      <span />
      <span />
    </span>
  )
}

export { Spinner }
