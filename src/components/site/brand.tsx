import { cn } from '@/lib/utils'

/**
 * The BI plate, from the official files: ink plate on light, paper plate on dark.
 * The art is drawn on a 48px grid, so use 24, 48 or 96 to keep its pixels whole.
 */
export function Plate({ size = 24, className }: { size?: 24 | 48 | 96; className?: string }) {
  return (
    <span className={cn('inline-block shrink-0', className)} style={{ width: size, height: size }} aria-hidden="true">
      <img src="/brand/bi-plate-ink.svg" alt="" width={size} height={size} className="block dark:hidden" />
      <img src="/brand/bi-plate-paper.svg" alt="" width={size} height={size} className="hidden dark:block" />
    </span>
  )
}

/** The wordmark: name plus the maker's pixel. Live type so it follows the theme. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline font-medium tracking-[-0.02em]', className)}>
      Blade Instruments
      <span className="ml-[0.1em] inline-block size-[0.2em] bg-vermilion" aria-hidden="true" />
    </span>
  )
}
