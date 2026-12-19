'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Tabs as TabsPrimitive } from 'radix-ui'

// Peers on one page. Three looks: a track (default), a ruled line, and pills
// over a list. The gap between the list and its panel is the component's.
// Docs: ui.bladeinstruments.com/components/tabs
function Tabs({ className, orientation = 'horizontal', ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn('group/tabs flex gap-4 data-[orientation=horizontal]:flex-col', className)}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  'group/tabs-list inline-flex w-fit items-center justify-center text-graphite group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch',
  {
    variants: {
      variant: {
        default: 'bg-paper-well p-1',
        // The list's own rule, with the active tab's line drawn over it.
        line: 'gap-4 group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=vertical]/tabs:gap-0 group-data-[orientation=vertical]/tabs:border-r',
        // Views over one list: no track, the active tab a well. A row too long
        // for its space scrolls sideways rather than wrapping.
        pill: 'w-auto max-w-full justify-start gap-1 overflow-x-auto scrollbar-none',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function TabsList({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'relative inline-flex h-8 flex-1 items-center justify-center gap-2 px-3 text-small font-medium whitespace-nowrap text-graphite',
        'outline-offset-2 hover:text-ink focus-visible:outline focus-visible:outline-ring',
        'disabled:cursor-not-allowed disabled:text-faint disabled:hover:text-faint data-[state=active]:text-ink',
        'group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // default: the active tab is paper in the well.
        'group-data-[variant=default]/tabs-list:data-[state=active]:bg-paper',
        // line: a 1px ink line over the list's rule.
        'group-data-[variant=line]/tabs-list:h-10 group-data-[variant=line]/tabs-list:flex-none group-data-[variant=line]/tabs-list:px-0',
        'group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:pr-4',
        'after:absolute after:hidden after:bg-ink group-data-[variant=line]/tabs-list:data-[state=active]:after:block',
        'group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:-bottom-px group-data-[orientation=horizontal]/tabs:after:h-px',
        'group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-px group-data-[orientation=vertical]/tabs:after:w-px',
        // pill: the active tab is a well, the rest sit on the page.
        'group-data-[variant=pill]/tabs-list:flex-none group-data-[variant=pill]/tabs-list:font-normal group-data-[variant=pill]/tabs-list:data-[state=active]:bg-paper-well',
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn('flex-1 text-body outline-offset-2', className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
