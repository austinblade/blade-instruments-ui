import * as React from 'react'
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type ColumnDef,
  type ReactTable,
  type RowData,
  type TableOptions,
} from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, Settings2Icon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableSortHead } from '@/components/ui/table'

// The Table parts driven by TanStack Table: sorting, row selection, a filter,
// column visibility and paging. Docs: ui.bladeinstruments.com/components/data-table

// One feature set for every data table, so the column helper and the table
// agree on types without each caller registering features. Sort and filter
// functions are imported one by one: spreading `sortFns` would bundle all of
// them.
const features = tableFeatures({
  rowSortingFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  filterFns: { includesString: filterFn_includesString },
})

type DataTableFeatures = typeof features
type DataTableColumn<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  // Columns of different value types share one array.
  any
>
type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>

/** The column helper for a data table: `accessor`, `display` and `group`. */
function createDataTableColumns<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

type UseDataTableOptions<TData extends RowData> = Omit<
  TableOptions<DataTableFeatures, TData>,
  'features' | 'columns'
> & {
  columns: DataTableColumn<TData>[]
  /** Rows per page. Leave it out and every row renders. */
  pageSize?: number
}

/**
 * The TanStack instance behind a data table. State is uncontrolled by default;
 * pass `state` and the matching `on*Change` to own a slice, and the `manual*`
 * flags when the server sorts, filters or pages.
 */
function useDataTable<TData extends RowData>({ pageSize, initialState, ...options }: UseDataTableOptions<TData>) {
  return useTable({
    features,
    // Without a page size the paginated row model passes every row through.
    manualPagination: pageSize === undefined,
    globalFilterFn: 'includesString',
    // Range selection is off until something says which event means "range".
    isRowRangeSelectionEvent: (event) => (event as React.MouseEvent).shiftKey === true,
    initialState: {
      ...initialState,
      // Not paging is one page holding every row, so the pagination reads
      // "Page 1 of 1" and its buttons stay off.
      pagination: { pageIndex: 0, pageSize: pageSize ?? Number.MAX_SAFE_INTEGER },
    },
    ...options,
  })
}

/** A checkbox column. Shift-click a row to select the range since the last. */
function selectColumn<TData extends RowData>(): DataTableColumn<TData> {
  return {
    id: 'select',
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows"
        checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? 'indeterminate' : false}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        // TanStack's handler reads `event.target.checked`, which a Radix
        // checkbox — a button — does not have. A plain toggle survives the
        // `undefined`; a shift-click range passes it on and clears the rows.
        onClick={(event) =>
          row.getToggleSelectedHandler()({
            shiftKey: event.shiftKey,
            target: { checked: !row.getIsSelected() },
          })
        }
      />
    ),
  }
}

type DataTableColumnMeta = {
  /** Right-aligns the header and cells and lines the digits up. */
  numeric?: boolean
  /** A label for the column menu when `header` is not a string. */
  label?: string
}

function metaOf(meta: unknown): DataTableColumnMeta {
  return (meta ?? {}) as DataTableColumnMeta
}

/**
 * Renders a `useDataTable` instance onto the Table parts. `layout="page"`
 * keeps the header stuck to the page as it scrolls and clips what will not
 * fit; `layout="contained"` scrolls both ways inside a box whose height the
 * caller sets.
 */
function DataTable<TData extends RowData>({
  table,
  layout = 'page',
  loading = false,
  empty = 'No results.',
  className,
  ...props
}: React.ComponentProps<'div'> & {
  table: DataTableInstance<TData>
  layout?: 'page' | 'contained'
  /** Shows skeleton rows in place of the body. */
  loading?: boolean
  /** What the body says when no row survives the filter. */
  empty?: React.ReactNode
}) {
  const columns = table.getVisibleLeafColumns().length
  const rows = table.getRowModel().rows

  return (
    <div
      data-slot="data-table"
      data-layout={layout}
      // A scroller has to be reachable by keyboard to be scrollable by it.
      {...(layout === 'contained' ? { role: 'region', tabIndex: 0, 'aria-label': 'Table' } : {})}
      className={cn(
        layout === 'contained' && 'overflow-auto border outline-offset-2 focus-visible:outline focus-visible:outline-ring',
        className,
      )}
      {...props}
    >
      <Table overflow="clip">
        <TableHeader sticky>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => {
                const variant = metaOf(header.column.columnDef.meta).numeric ? 'numeric' : 'default'
                const content = header.isPlaceholder ? null : <table.FlexRender header={header} />
                return header.column.getCanSort() ? (
                  <TableSortHead
                    key={header.id}
                    variant={variant}
                    sorted={header.column.getIsSorted()}
                    onSort={header.column.getToggleSortingHandler()}
                  >
                    {content}
                  </TableSortHead>
                ) : (
                  <TableHead key={header.id} variant={variant}>
                    {content}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 5 }, (_, index) => (
              <TableRow key={index}>
                <TableCell colSpan={columns}>
                  <Skeleton className="h-5 w-full" />
                </TableCell>
              </TableRow>
            ))
          ) : rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} variant={metaOf(cell.column.columnDef.meta).numeric ? 'numeric' : 'default'}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns}>
                <div className="flex h-20 items-center justify-center text-muted-foreground">{empty}</div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

/** The row above a table: filter on the left, actions on the right. */
function DataTableToolbar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="data-table-toolbar" className={cn('flex flex-wrap items-center gap-2', className)} {...props} />
  )
}

/** Filters every column at once through the table's global filter. */
function DataTableFilter<TData extends RowData>({
  table,
  className,
  placeholder = 'Filter…',
  ...props
}: React.ComponentProps<typeof InputGroup> & {
  table: DataTableInstance<TData>
  placeholder?: string
}) {
  return (
    <InputGroup data-slot="data-table-filter" className={cn('w-full sm:w-72', className)} {...props}>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        aria-label={placeholder}
        placeholder={placeholder}
        value={String(table.state.globalFilter ?? '')}
        onChange={(event) => table.setGlobalFilter(event.target.value)}
      />
    </InputGroup>
  )
}

/** A menu of the columns that can be hidden. */
function DataTableColumns<TData extends RowData>({
  table,
  children = 'Columns',
  ...props
}: React.ComponentProps<typeof Button> & {
  table: DataTableInstance<TData>
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button data-slot="data-table-columns" variant="outline" size="sm" {...props}>
          <Settings2Icon />
          {children}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Show columns</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {table
          .getAllLeafColumns()
          .filter((column) => column.getCanHide())
          .map((column) => {
            const header = column.columnDef.header
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
                // Keep the menu open while several are toggled.
                onSelect={(event) => event.preventDefault()}
              >
                {metaOf(column.columnDef.meta).label ?? (typeof header === 'string' ? header : column.id)}
              </DropdownMenuCheckboxItem>
            )
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Selection count on the left, previous and next on the right. */
function DataTablePagination<TData extends RowData>({
  table,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  table: DataTableInstance<TData>
}) {
  // Both counts are of the rows the filter leaves, so the selection never
  // reads as more than the total.
  const selected = table.getFilteredSelectedRowModel().rows.length
  const total = table.getFilteredRowModel().rows.length
  const { pageIndex } = table.state.pagination
  const pages = Math.max(table.getPageCount(), 1)

  return (
    <div
      data-slot="data-table-pagination"
      className={cn('flex flex-wrap items-center justify-between gap-4 text-small text-muted-foreground', className)}
      {...props}
    >
      <span aria-live="polite">
        {selected ? `${selected} of ${total} selected` : `${total} ${total === 1 ? 'row' : 'rows'}`}
      </span>
      <div className="flex items-center gap-2">
        <span className="tabular-nums">
          Page {pageIndex + 1} of {pages}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous page"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          <ChevronLeftIcon />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next page"
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  )
}

export {
  DataTable,
  DataTableColumns,
  DataTableFilter,
  DataTablePagination,
  DataTableToolbar,
  createDataTableColumns,
  selectColumn,
  useDataTable,
  type DataTableColumn,
  type DataTableColumnMeta,
}
