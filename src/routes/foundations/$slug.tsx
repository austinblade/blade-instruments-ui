import type { ComponentType } from 'react'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { foundations, sections } from '@/lib/site'
import { DocsPage } from '@/components/site/docs-page'
import index from '@/generated/search-index.json'

const pages = import.meta.glob<{ default: ComponentType }>('../../../content/foundations/*.mdx', { eager: true })
const pageFor = (slug: string) => pages[`../../../content/foundations/${slug}.mdx`]

export const Route = createFileRoute('/foundations/$slug')({
  loader: ({ params }) => {
    const i = foundations.findIndex((f) => f.slug === params.slug)
    if (i === -1 || !pageFor(params.slug)) throw notFound()
    return { i }
  },
  head: ({ params }) => {
    const f = foundations.find((x) => x.slug === params.slug)
    return { meta: f ? [{ title: `${f.title} · Blade Instruments UI` }, { name: 'description', content: f.description }] : [] }
  },
  component: FoundationPage,
})

function FoundationPage() {
  const { slug } = Route.useParams()
  const { i } = Route.useLoaderData()
  const f = foundations[i]
  const Content = pageFor(slug).default
  return (
    <DocsPage
      sections={sections}
      current={`/foundations/${slug}`}
      navLabel="Design system"
      eyebrow={`FOUNDATIONS · ${String(i + 1).padStart(2, '0')}`}
      title={f.title}
      description={f.description}
      headings={index.find((p) => p.slug === slug)?.headings ?? []}
    >
      <Content />
    </DocsPage>
  )
}
