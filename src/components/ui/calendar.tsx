'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { DayPicker, getDefaultClassNames, type DayButton, type Locale } from 'react-day-picker'

import { Button, buttonVariants } from '@/components/ui/button'
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from 'lucide-react'

// A month as a grid of 32px days. Today is underlined in vermilion; the chosen
// day is ink, and the days inside a range are the well.
// A calendar dropped straight onto a page is a panel and wants an edge; one
// inside a Popover or a Card already has that container's, so the background
// drops there and `outline` is opt-in. Docs: ui.bladeinstruments.com/components/calendar
const calendarVariants = cva(
  'group/calendar bg-background p-3 in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-rule',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const noop = () => () => {}
const NO_DAY = new Date(0)

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'ghost',
  locale,
  formatters,
  components,
  variant = 'default',
  today: todayProp,
  defaultMonth: defaultMonthProp,
  ...props
}: React.ComponentProps<typeof DayPicker> &
  VariantProps<typeof calendarVariants> & {
    buttonVariant?: React.ComponentProps<typeof Button>['variant']
  }) {
  const defaultClassNames = getDefaultClassNames()
  // Today is the browser's. A server render may sit in another time zone (UTC
  // on Workers) and mark a different day, which breaks hydration. So until the
  // calendar is on the client, no day is today; it opens on the server's month.
  const onClient = React.useSyncExternalStore(noop, () => true, () => false)
  const today = todayProp ?? (onClient ? undefined : NO_DAY)
  const defaultMonth = defaultMonthProp ?? (props.month || onClient ? undefined : new Date())

  return (
    <DayPicker
      today={today}
      defaultMonth={defaultMonth}
      showOutsideDays={showOutsideDays}
      className={cn(
        calendarVariants({ variant }),
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: 'short' }),
        ...formatters,
      }}
      classNames={{
        root: cn('w-fit', defaultClassNames.root),
        months: cn('relative flex flex-col gap-4 md:flex-row', defaultClassNames.months),
        month: cn('flex w-full flex-col gap-4', defaultClassNames.month),
        nav: cn('absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1', defaultClassNames.nav),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant, size: 'icon-sm' }),
          'select-none',
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant, size: 'icon-sm' }),
          'select-none',
          defaultClassNames.button_next,
        ),
        month_caption: cn(
          'flex h-8 w-full items-center justify-center px-8',
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(
          'flex h-8 w-full items-center justify-center gap-2 text-small font-medium',
          defaultClassNames.dropdowns,
        ),
        dropdown_root: cn('relative has-focus-visible:outline has-focus-visible:outline-offset-2 has-focus-visible:outline-ring', defaultClassNames.dropdown_root),
        dropdown: cn('absolute inset-0 bg-popover opacity-0', defaultClassNames.dropdown),
        caption_label: cn(
          'font-medium select-none',
          captionLayout === 'label'
            ? 'text-small'
            : 'flex items-center gap-1 text-small [&>svg]:size-4 [&>svg]:text-muted-foreground',
          defaultClassNames.caption_label,
        ),
        month_grid: cn('w-full border-collapse', defaultClassNames.month_grid),
        weekdays: cn('flex', defaultClassNames.weekdays),
        weekday: cn(
          'w-8 flex-1 border-0 p-0 font-pixel text-pixel-label font-normal text-muted-foreground uppercase select-none',
          defaultClassNames.weekday,
        ),
        week: cn('mt-2 flex w-full', defaultClassNames.week),
        week_number_header: cn('w-8 border-0 p-0 select-none', defaultClassNames.week_number_header),
        week_number: cn('border-0 p-0 font-pixel text-pixel-label text-muted-foreground select-none', defaultClassNames.week_number),
        day: cn('group/day relative h-8 w-full border-0 p-0 text-center select-none', defaultClassNames.day),
        range_start: cn('bg-paper-well', defaultClassNames.range_start),
        range_middle: cn('bg-paper-well', defaultClassNames.range_middle),
        range_end: cn('bg-paper-well', defaultClassNames.range_end),
        today: cn('text-foreground', defaultClassNames.today),
        outside: cn('text-muted-foreground aria-selected:text-muted-foreground', defaultClassNames.outside),
        disabled: cn('text-muted-foreground line-through', defaultClassNames.disabled),
        hidden: cn('invisible', defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return <div data-slot="calendar" ref={rootRef} className={cn(className)} {...props} />
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === 'left') {
            return <ChevronLeftIcon className={cn('size-4', className)} strokeLinecap="square" {...props} />
          }

          if (orientation === 'right') {
            return <ChevronRightIcon className={cn('size-4', className)} strokeLinecap="square" {...props} />
          }

          return <ChevronDownIcon className={cn('size-4', className)} {...props} />
        },
        DayButton: ({ ...props }) => <CalendarDayButton locale={locale} {...props} />,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td className="border-0 p-0" {...props}>
              <div className="flex size-8 items-center justify-center text-center">{children}</div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      // Not size="icon": a day is named by react-day-picker's aria-label, and it
      // fills its cell rather than holding a square of its own.
      variant="ghost"
      size="sm"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        'relative isolate z-10 flex h-8 w-full flex-col gap-1 border-0 px-0 text-small font-normal tabular-nums group-data-[focused=true]/day:z-20',
        'data-[range-middle=true]:bg-paper-well data-[range-middle=true]:text-foreground',
        'data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-graphite',
        'data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-graphite',
        'data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:hover:bg-graphite',
        '[&>span]:text-small [&>span]:text-graphite',
        'group-data-[today=true]/day:underline group-data-[today=true]/day:decoration-vermilion group-data-[today=true]/day:decoration-1 group-data-[today=true]/day:underline-offset-4',
        'group-data-[outside=true]/day:text-muted-foreground group-data-[disabled=true]/day:text-graphite group-data-[disabled=true]/day:line-through',
        defaultClassNames.day,
        className,
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
