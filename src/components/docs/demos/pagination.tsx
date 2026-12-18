import * as React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

// The wired-up example on content/components/pagination.mdx: the current page
// and its neighbours, kept in state. A real list would put the page in the URL.
export function PaginationDemo() {
  const [page, setPage] = React.useState(4)
  const total = 12
  const go = (to: number) => (event: React.MouseEvent) => {
    event.preventDefault()
    setPage(Math.min(total, Math.max(1, to)))
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href={`?page=${page - 1}`} onClick={go(page - 1)} aria-disabled={page === 1} />
        </PaginationItem>
        {[page - 1, page, page + 1]
          .filter((value) => value >= 1 && value <= total)
          .map((value) => (
            <PaginationItem key={value}>
              <PaginationLink href={`?page=${value}`} isActive={value === page} onClick={go(value)}>
                {value}
              </PaginationLink>
            </PaginationItem>
          ))}
        {page + 1 < total && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationNext href={`?page=${page + 1}`} onClick={go(page + 1)} aria-disabled={page === total} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
