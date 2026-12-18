import type { ComponentType } from 'react'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { pageHref, pagesIn, sections } from '@/lib/site'
import { DocsPage } from '@/components/site/docs-page'

// Every documentation page: content/<section>/<slug>.mdx, listed in content/sections.json.
const content = import.meta.glob<{ default: ComponentType }>('../../../content/*/*.mdx', { eager: true })

export const Route = createFileRoute('/$section/$slug')({
  loader: ({ params }) => {
    const pages = pagesIn(params.section)
    const i = pages.findIndex((p) => p.slug === params.slug)
    if (i === -1) throw notFound()
    return { page: pages[i], number: i + 1 }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.page.title} · Blade Instruments UI` },
          { name: 'description', content: loaderData.page.description },
        ]
      : [],
  }),
  component: Page,
})

function Page() {
  const { page, number } = Route.useLoaderData()
  const Content = content[`../../../content/${page.section}/${page.slug}.mdx`].default
  return (
    <DocsPage
      sections={sections}
      current={pageHref(page)}
      navLabel="Design system"
      eyebrow={`${page.section.toUpperCase()} · ${String(number).padStart(2, '0')}`}
      title={page.title}
      description={page.description}
      headings={page.headings}
    >
      <Content />
    </DocsPage>
  )
}
