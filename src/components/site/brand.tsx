import { cn } from '@/lib/utils'

/** The wordmark: name plus the maker's pixel. Live type so it follows the theme. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline font-medium tracking-tight', className)}>
      Blade Instruments
      <span className="maker-pixel" aria-hidden="true" />
    </span>
  )
}
