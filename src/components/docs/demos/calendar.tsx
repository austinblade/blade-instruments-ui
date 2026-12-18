import * as React from 'react'
import type { DateRange } from 'react-day-picker'
import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

// Demos for content/components/calendar.mdx.

export function CalendarSingle() {
  const [date, setDate] = React.useState<Date | undefined>()
  return (
    <div className="grid gap-3">
      <Calendar mode="single" variant="outline" selected={date} onSelect={setDate} />
      <p className="text-small text-muted-foreground">{date ? date.toLocaleDateString() : 'Pick a day.'}</p>
    </div>
  )
}

export function CalendarDatePicker() {
  const [date, setDate] = React.useState<Date | undefined>()
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-56 justify-start">
          <CalendarIcon />
          {date ? date.toLocaleDateString() : 'Pick a date'}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={date} onSelect={setDate} autoFocus />
      </PopoverContent>
    </Popover>
  )
}

export function CalendarRange() {
  const [range, setRange] = React.useState<DateRange | undefined>()
  return (
    <div className="grid gap-3">
      <Calendar mode="range" variant="outline" numberOfMonths={2} selected={range} onSelect={setRange} />
      <p className="text-small text-muted-foreground">
        {range?.from
          ? `${range.from.toLocaleDateString()} to ${range.to?.toLocaleDateString() ?? '…'}`
          : 'Pick the first day, then the last.'}
      </p>
    </div>
  )
}
