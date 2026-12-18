import { useEffect, useRef, type ComponentType } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { foundations } from '@/lib/site'
import { Sidebar } from '@/components/site/sidebar'
import { Toc } from '@/components/site/toc'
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
  const headings = index.find((p) => p.slug === slug)?.headings ?? []
  const prev = foundations[i - 1]
  const next = foundations[i + 1]
  const tabs = useRef<HTMLElement>(null)

  // On phones the tab strip scrolls sideways; keep the current page's tab in view.
  useEffect(() => {
    const nav = tabs.current
    const tab = nav?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!nav || !tab) return
    const n = nav.getBoundingClientRect()
    const t = tab.getBoundingClientRect()
    nav.scrollLeft += t.left - n.left - (n.width - t.width) / 2
  }, [slug])

  return (
    <div className="mx-auto grid max-w-page gap-12 px-4 md:grid-cols-[180px_minmax(0,1fr)] md:px-6 xl:grid-cols-[180px_minmax(0,1fr)_180px]">
      <aside className="hidden md:block">
        <div className="sticky top-header py-16">
          <Sidebar current={slug} />
        </div>
      </aside>

      <main className="min-w-0 py-12 md:py-16">
        <nav ref={tabs} aria-label="Foundations" className="-mx-4 mb-8 flex gap-4 overflow-x-auto border-b border-rule px-4 pb-3 text-small md:hidden">
          {foundations.map((x) => (
            <Link
              key={x.slug}
              to="/foundations/$slug"
              params={{ slug: x.slug }}
              className={x.slug === slug ? 'shrink-0 text-ink' : 'shrink-0 text-graphite'}
              aria-current={x.slug === slug ? 'page' : undefined}
            >
              {x.title}
            </Link>
          ))}
        </nav>
        <header className="max-w-measure">
          <div className="font-pixel text-pixel-label text-graphite">
            FOUNDATIONS · {String(i + 1).padStart(2, '0')}
          </div>
          <h1 className="text-display mt-2">{f.title}</h1>
          <p className="mt-3 text-subhead font-normal text-graphite">{f.description}</p>
        </header>

        <article className="doc mt-12">
          <Content />
        </article>

        <nav className="mt-16 grid gap-4 border-t border-rule pt-6 sm:grid-cols-2" aria-label="Pagination">
          {prev ? (
            <Link to="/foundations/$slug" params={{ slug: prev.slug }} className="group">
              <span className="font-pixel text-pixel-label text-graphite">PREVIOUS</span>
              <div className="mt-1 group-hover:text-indigo">{prev.title}</div>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to="/foundations/$slug" params={{ slug: next.slug }} className="group sm:text-right">
              <span className="font-pixel text-pixel-label text-graphite">NEXT</span>
              <div className="mt-1 group-hover:text-indigo">{next.title}</div>
            </Link>
          )}
        </nav>
      </main>

      <aside className="hidden xl:block">
        <div className="sticky top-header py-16">
          <Toc headings={headings} />
        </div>
      </aside>
    </div>
  )
}
