import * as React from 'react'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

// Demos for content/components/slider.mdx.

export function SliderPriceRange() {
  const [range, setRange] = React.useState([25, 75])
  return (
    <div className="grid w-full max-w-mark gap-3">
      <div className="flex items-baseline justify-between">
        <Label id="price-range">Price range</Label>
        <span className="font-mono text-code text-muted-foreground tabular-nums">
          ${range[0]} to ${range[1]}
        </span>
      </div>
      <Slider value={range} onValueChange={setRange} max={100} step={5} aria-labelledby="price-range" />
    </div>
  )
}
