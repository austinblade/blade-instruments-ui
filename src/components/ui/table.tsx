import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from 'lucide-react'

// `overflow-x-auto` makes the container a scroll container on both axes — CSS
// turns the other axis's `visible` into `auto` — so a sticky header inside it
// sticks to the container and never to the page. `clip` cuts off what does not
// fit instead of scrolling it, and is not a scroll container, so a sticky
// header sticks to whatever does scroll: the page, or a ScrollArea around it.
const tableVariants = cva('relative w-full', {
  variants: {
    overflow: {
      scroll: 'overflow-x-auto',
      clip: 'overflow-x-clip',
    },
  },
  defaultVariants: {
    overflow: 'scroll',
  },
})

function Table({
  className,
  overflow = 'scroll',
  ...props
}: React.ComponentProps<'table'> & VariantProps<typeof tableVariants>) {
  return (
    <div data-slot="table-container" data-overflow={overflow} className={tableVariants({ overflow })}>
      <table data-slot="table" className={cn('w-full caption-bottom text-small', className)} {...props} />
    </div>
  )
}

// A sticky header needs a fill or the rows scroll through it. It takes the
// surface it sits on, which is the page unless a Card says otherwise. It only
// sticks when the Table above it is `overflow="clip"`, and it sticks to the
// scroller's padding edge — padding on the scroller itself leaves a gap the
// rows show through, so pad a child instead. `top-*` clears a fixed app bar.
//
// A collapsed border stays with the table rather than travelling with a sticky
// header, so the rule under it is drawn by the header itself.
function TableHeader({ className, sticky = false, ...props }: React.ComponentProps<'thead'> & { sticky?: boolean }) {
  return (
    <thead
      data-slot="table-header"
      data-sticky={sticky || undefined}
      className={cn(
        '[&_tr]:border-b',
        sticky &&
          'sticky top-0 z-10 bg-background after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border in-data-[slot=card]:bg-card [&_tr]:border-b-0',
        className,
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return <tbody data-slot="table-body" className={cn('[&_tr:last-child]:border-0', className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn('border-t bg-muted font-medium [&>tr]:last:border-b-0', className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        'border-b transition-colors hover:bg-muted has-aria-expanded:bg-muted data-[state=selected]:bg-muted',
        className,
      )}
      {...props}
    />
  )
}

// Column heads are set as the system's labels: the pixel face, small caps size,
// graphite. A sorted column's head goes to ink.
const tableHeadVariants = cva(
  'h-10 px-2 text-left align-middle font-pixel text-pixel-label font-normal whitespace-nowrap text-muted-foreground uppercase data-[sorted]:text-foreground [&:has([role=checkbox])]:pr-0',
  {
    variants: {
      variant: {
        default: '',
        numeric: 'text-right',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function TableHead({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'th'> & VariantProps<typeof tableHeadVariants>) {
  return (
    <th
      data-slot="table-head"
      data-variant={variant}
      className={cn(tableHeadVariants({ variant, className }))}
      {...props}
    />
  )
}

// A money column wants its digits to line up and sit against the right edge; an
// identifier or version wants to read as a literal. Both were being written by
// hand at every call site, which is the whole reason they are variants. The
// header over a numeric column takes `TableHead variant="numeric"`.
const tableCellVariants = cva('p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0', {
  variants: {
    variant: {
      default: '',
      numeric: 'text-right tabular-nums',
      code: 'font-mono text-code',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function TableCell({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'td'> & VariantProps<typeof tableCellVariants>) {
  return (
    <td
      data-slot="table-cell"
      data-variant={variant}
      className={cn(tableCellVariants({ variant, className }))}
      {...props}
    />
  )
}

/**
 * A header cell that sorts. The button fills the label; `aria-sort` sits on
 * the `th` and only on the column that is sorted. The unsorted glyph is a
 * different shape from the arrows, so the state does not hang on colour.
 * `onSort` gets the click, so a shift-click can add a second sort.
 */
function TableSortHead({
  sorted = false,
  onSort,
  children,
  ...props
}: React.ComponentProps<typeof TableHead> & {
  /** The direction this column is sorted in, or `false` when it is not. */
  sorted?: 'asc' | 'desc' | false
  onSort?: React.MouseEventHandler<HTMLButtonElement>
}) {
  const Icon = sorted === 'asc' ? ArrowUpIcon : sorted === 'desc' ? ArrowDownIcon : ChevronsUpDownIcon

  return (
    <TableHead
      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}
      data-sorted={sorted || undefined}
      {...props}
    >
      <button
        type="button"
        data-slot="table-sort-button"
        onClick={onSort}
        className="-mx-1 inline-flex h-8 items-center gap-1 px-1 uppercase hover:bg-muted hover:text-foreground in-data-[variant=numeric]:flex-row-reverse [&_svg]:size-3 [&_svg]:shrink-0"
      >
        {children}
        <Icon aria-hidden className={cn(!sorted && 'text-muted-foreground')} />
      </button>
    </TableHead>
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return (
    <caption data-slot="table-caption" className={cn('mt-4 text-small text-muted-foreground', className)} {...props} />
  )
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableSortHead, TableRow, TableCell, TableCaption }
