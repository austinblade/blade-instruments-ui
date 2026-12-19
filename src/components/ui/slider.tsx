'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Slider as SliderPrimitive } from 'radix-ui'

// A 4px rule with an ink range and square 16px thumbs. Pass two values for a
// range. Vertical fills its container's height, so give the container one.
// Docs: ui.bladeinstruments.com/components/slider
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const _values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max]),
    [value, defaultValue, min, max],
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'group/slider relative flex w-full touch-none items-center select-none data-disabled:cursor-not-allowed',
        'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden bg-rule data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-primary select-none group-data-disabled/slider:bg-graphite data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className={cn(
            'relative block size-4 shrink-0 border border-ink bg-background outline-offset-2 transition-colors select-none',
            'after:absolute after:-inset-1 hover:bg-paper-well focus-visible:outline focus-visible:outline-ring',
            'data-disabled:pointer-events-none data-disabled:border-rule data-disabled:bg-paper-well',
          )}
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
