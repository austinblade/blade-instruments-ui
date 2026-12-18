import { Link } from '@tanstack/react-router'
import { REPO_URL } from '@/lib/site'
import { Plate, Wordmark } from './brand'
import { Search } from './search'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-header max-w-page items-center gap-4 px-4 md:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Blade Instruments UI, home">
          <Plate size={24} className="sm:hidden" />
          <Wordmark className="hidden whitespace-nowrap sm:inline-flex" />
          <span className="font-pixel text-pixel-label text-graphite">UI</span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <Search />
          <ThemeToggle />
          <a href={REPO_URL} className="hidden h-8 items-center px-2 text-small text-graphite hover:text-ink sm:flex">
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}
