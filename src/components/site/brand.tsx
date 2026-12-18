import { cn } from '@/lib/utils'

/** The BI plate, drawn in the current ink so it follows the theme. */
export function Plate({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn('notch inline-flex items-center justify-center bg-ink font-pixel text-pixel-label text-paper', className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      BI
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
