import { ArchiveIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DataTable,
  DataTableColumns,
  DataTableFilter,
  DataTablePagination,
  DataTableToolbar,
  createDataTableColumns,
  selectColumn,
  useDataTable,
  type DataTableColumn,
} from '@/components/ui/data-table'

// The tables on content/components/data-table.mdx. A table needs a hook, so
// each example is a component here.

const statuses = ['To do', 'In progress', 'Blocked', 'Done'] as const

type Task = {
  id: string
  title: string
  status: (typeof statuses)[number]
  owner: string
  points: number
}

const titles = [
  'Retry failed webhook deliveries',
  'Paginate the audit log',
  'Move session tokens to the edge store',
  'Archive stale branches nightly',
  'Explain the rollout percentage',
  'Wire the release checklist to the deploy hook',
  'Check the overlay scrim in both themes',
]

const tasks: Task[] = Array.from({ length: 21 }, (_, index) => ({
  id: `TASK-${101 + index}`,
  title: titles[(index * 3) % titles.length],
  status: statuses[(index * 3) % statuses.length],
  owner: ['Austin', 'Rhea', 'Mo', 'Jun'][index % 4],
  points: [1, 2, 3, 5, 8, 13][(index * 5) % 6],
}))

const column = createDataTableColumns<Task>()

const columns: DataTableColumn<Task>[] = [
  selectColumn<Task>(),
  column.accessor('id', {
    header: 'Task',
    cell: (info) => <span className="font-mono text-code">{info.getValue()}</span>,
  }),
  column.accessor('title', { header: 'Title', sortFn: 'text' }),
  column.accessor('status', {
    header: 'Status',
    // Workflow order, not alphabetical.
    sortFn: (a, b) => statuses.indexOf(a.original.status) - statuses.indexOf(b.original.status),
  }),
  column.accessor('owner', { header: 'Owner' }),
  column.accessor('points', { header: 'Points', sortFn: 'basic', meta: { numeric: true } }),
]

export function DataTableTasksDemo() {
  const table = useDataTable({
    data: tasks,
    columns,
    initialState: { sorting: [{ id: 'points', desc: true }] },
  })
  const selected = table.getFilteredSelectedRowModel().rows.length

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <DataTableToolbar>
        <DataTableFilter table={table} placeholder="Filter tasks" />
        <div className="flex-1" />
        {selected ? (
          <Button variant="outline" size="sm">
            <ArchiveIcon />
            Archive {selected}
          </Button>
        ) : null}
        <DataTableColumns table={table} />
      </DataTableToolbar>
      <DataTable table={table} className="overflow-x-auto" />
      <DataTablePagination table={table} />
    </div>
  )
}

export function DataTablePagedDemo() {
  const table = useDataTable({ data: tasks, columns, pageSize: 5 })

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <DataTable table={table} className="overflow-x-auto" />
      <DataTablePagination table={table} />
    </div>
  )
}

export function DataTableContainedDemo() {
  const table = useDataTable({ data: tasks, columns })
  return <DataTable table={table} layout="contained" aria-label="Tasks" className="h-72 w-full" />
}

export function DataTableEmptyDemo() {
  const table = useDataTable({ data: tasks, columns, initialState: { globalFilter: 'invoice' } })

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <DataTableToolbar>
        <DataTableFilter table={table} placeholder="Filter tasks" />
      </DataTableToolbar>
      <DataTable table={table} empty="No tasks match that filter." className="overflow-x-auto" />
    </div>
  )
}

export function DataTableLoadingDemo() {
  const table = useDataTable({ data: [], columns })
  return <DataTable table={table} loading className="w-full overflow-x-auto" />
}
