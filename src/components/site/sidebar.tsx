import { Link } from '@tanstack/react-router'
import { foundations } from '@/lib/site'

export function Sidebar({ current }: { current?: string }) {
  return (
    <nav aria-label="Design system" className="text-small">
      <div className="font-pixel text-pixel-label text-graphite">FOUNDATIONS</div>
      <ul className="mt-2">
        {foundations.map((f) => {
          const active = f.slug === current
          return (
            <li key={f.slug}>
              <Link
                to="/foundations/$slug"
                params={{ slug: f.slug }}
                className={
                  active
                    ? 'flex items-center gap-2 py-1 text-ink'
                    : 'flex items-center gap-2 py-1 text-graphite hover:text-ink'
                }
                aria-current={active ? 'page' : undefined}
              >
                <span className={active ? 'size-1 bg-vermilion' : 'size-1'} aria-hidden="true" />
                {f.title}
              </Link>
            </li>
          )
        })}
      </ul>
      <div className="mt-8 font-pixel text-pixel-label text-graphite">COMPONENTS</div>
      <p className="mt-2 pl-3 text-graphite">None yet.</p>
    </nav>
  )
}
