import * as React from 'react'
import { Progress } from '@/components/ui/progress'

// The live example on content/components/progress.mdx: a value that climbs and
// starts over, with its number beside it.
export function ProgressDemo() {
  const [value, setValue] = React.useState(10)

  React.useEffect(() => {
    const timer = setInterval(() => setValue((current) => (current >= 100 ? 0 : current + 5)), 400)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid w-full max-w-mark gap-2">
      <Progress value={value} aria-label="Upload" />
      <p className="font-pixel text-pixel-label text-muted-foreground tabular-nums">{value}%</p>
    </div>
  )
}
