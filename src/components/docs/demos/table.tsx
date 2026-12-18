import * as React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableSortHead,
} from '@/components/ui/table'

// The sortable example on content/components/table.mdx.

const invoices = [
  { id: 'INV-001', method: 'Credit card', amount: 250 },
  { id: 'INV-002', method: 'PayPal', amount: 150 },
  { id: 'INV-003', method: 'Bank transfer', amount: 350 },
  { id: 'INV-004', method: 'Credit card', amount: 450 },
]

type SortKey = 'id' | 'amount'

export function TableSortDemo() {
  const [sort, setSort] = React.useState<{ key: SortKey; desc: boolean }>({ key: 'amount', desc: true })
  const rows = [...invoices].sort((a, b) => {
    const order = sort.key === 'amount' ? a.amount - b.amount : a.id.localeCompare(b.id)
    return sort.desc ? -order : order
  })
  const sorted = (key: SortKey) => (sort.key === key ? (sort.desc ? 'desc' : 'asc') : false)
  const toggle = (key: SortKey) =>
    setSort((current) => ({ key, desc: current.key === key ? !current.desc : false }))

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableSortHead sorted={sorted('id')} onSort={() => toggle('id')}>
            Invoice
          </TableSortHead>
          <TableHead>Method</TableHead>
          <TableSortHead variant="numeric" sorted={sorted('amount')} onSort={() => toggle('amount')}>
            Amount
          </TableSortHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell variant="code">{invoice.id}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell variant="numeric">${invoice.amount.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

// Enough rows to scroll a 256px box.
const ledger = Array.from({ length: 16 }, (_, index) => ({
  id: `INV-${String(index + 1).padStart(3, '0')}`,
  method: ['Credit card', 'PayPal', 'Bank transfer'][index % 3],
  amount: 120 + ((index * 37) % 400),
}))

// The sticky-header example: the Table clips rather than scrolls, so its head
// sticks to the 256px box round it.
export function TableStickyDemo() {
  return (
    <div className="h-64 w-full overflow-y-auto border">
      <Table overflow="clip">
        <TableHeader sticky>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Method</TableHead>
            <TableHead variant="numeric">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ledger.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell variant="code">{invoice.id}</TableCell>
              <TableCell>{invoice.method}</TableCell>
              <TableCell variant="numeric">${invoice.amount.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
