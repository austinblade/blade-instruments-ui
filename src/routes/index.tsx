import { Link, createFileRoute } from '@tanstack/react-router'
import { foundations, REPO_URL, SITE_URL } from '@/lib/site'
import { Command } from '@/components/site/copy'
import { Wordmark } from '@/components/site/brand'

export const Route = createFileRoute('/')({
  component: Home,
})

function Cover() {
  // Blocks on a 96px module; dot grid of 4px squares at 16px pitch; one vermilion pixel out of place.
  const dots = []
  for (let row = 0; row < 9; row++)
    for (let col = 0; col < 5; col++) {
      const odd = row === 6 && col === 3
      dots.push(
        <rect
          key={`${row}-${col}`}
          x={14 + col * 16 + (odd ? 4 : 0)}
          y={14 + row * 16}
          width={4}
          height={4}
          fill={odd ? 'var(--vermilion)' : 'var(--graphite)'}
        />,
      )
    }
  return (
    <svg viewBox="0 0 480 288" className="h-auto w-full" aria-hidden="true">
      <path d="M96 0H272V16H288V192H96Z" fill="var(--ink)" />
      <rect x="288" y="0" width="192" height="96" fill="var(--vermilion)" />
      <rect x="288" y="96" width="96" height="192" fill="var(--celadon)" />
      <rect x="96" y="192" width="192" height="96" fill="var(--straw)" />
      <rect x="384" y="192" width="96" height="96" fill="var(--indigo)" />
      {dots}
    </svg>
  )
}

function Home() {
  return (
    <main className="mx-auto max-w-page px-4 md:px-6">
      <section className="grid items-end gap-12 border-b border-rule py-12 md:grid-cols-2 md:py-24">
        <div>
          <span className="font-pixel text-pixel-label text-graphite">DESIGN SYSTEM</span>
          <h1 className="mt-3 text-display sm:text-hero md:text-hero-large">
            Blade
            <br />
            Instruments
          </h1>
          <p className="mt-4 max-w-lede text-subhead font-normal text-graphite">
            Small, sharp tools and notes from the workbench.
          </p>
        </div>
        <Cover />
      </section>

      <section className="grid gap-12 border-b border-rule py-12 md:grid-cols-[240px_1fr] md:py-16">
        <div>
          <span className="font-pixel text-pixel-label text-graphite">FOUNDATIONS</span>
          <p className="mt-2 text-small text-graphite">Everything else is built from these.</p>
        </div>
        <ol className="border-t border-rule">
          {foundations.map((f, i) => (
            <li key={f.slug}>
              <Link
                to="/$section/$slug"
                params={{ section: f.section, slug: f.slug }}
                className="group grid grid-cols-[40px_1fr] items-baseline gap-4 border-b border-rule py-4 sm:grid-cols-[40px_200px_1fr]"
              >
                <span className="font-pixel text-pixel-label text-graphite">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-subhead group-hover:text-indigo">{f.title}</span>
                <span className="col-start-2 text-graphite sm:col-start-3">{f.description}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-12 border-b border-rule py-12 md:grid-cols-[240px_1fr] md:py-16">
        <div>
          <span className="font-pixel text-pixel-label text-graphite">USE IT</span>
          <p className="mt-2 text-small text-graphite">In any shadcn project.</p>
        </div>
        <div className="min-w-0 max-w-column">
          <p>Install the theme to give every shadcn component the Blade Instruments palette, type stacks and square corners, in light and dark.</p>
          <Command className="mt-4">{`npx shadcn@latest add ${SITE_URL}/r/theme.json`}</Command>
          <p className="mt-4 text-small text-graphite">
            For the whole system, with the locked theme and the lint rules that enforce it, add{' '}
            <code className="font-mono text-code">standards</code> instead. For an agent skill that reviews and finishes
            UI against these rules, add <code className="font-mono text-code">design-review</code>. For AI tools, the
            whole system is at{' '}
            <a href="/llms.txt" className="text-indigo underline underline-offset-2">
              /llms.txt
            </a>
            .
          </p>
        </div>
      </section>

      <footer className="flex flex-wrap items-baseline justify-between gap-4 py-12 text-small text-graphite">
        <Wordmark className="text-ink" />
        <span>
          Open source.{' '}
          <a href={REPO_URL} className="text-indigo underline underline-offset-2">
            View the repository
          </a>
          .
        </span>
      </footer>
    </main>
  )
}
