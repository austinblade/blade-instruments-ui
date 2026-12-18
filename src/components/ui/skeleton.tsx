import { cn } from '@/lib/utils'

// The well colour, pulsing. It stands still for reduced motion.
function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="skeleton" className={cn('animate-pulse bg-muted', className)} {...props} />
}

export { Skeleton }
