import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { pagesIn } from '@/lib/site'

// /foundations and /components open their first page.
export const Route = createFileRoute('/$section/')({
  beforeLoad: ({ params }) => {
    const first = pagesIn(params.section)[0]
    if (!first) throw notFound()
    throw redirect({ to: '/$section/$slug', params: { section: first.section, slug: first.slug } })
  },
})
