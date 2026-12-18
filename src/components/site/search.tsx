import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Command } from 'cmdk'
import { Dialog } from 'radix-ui'
import index from '@/generated/search-index.json'

export function Search() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (slug: string, hash?: string) => {
    setOpen(false)
    navigate({ to: '/foundations/$slug', params: { slug }, hash })
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="flex h-8 w-24 items-center justify-between sm:w-44 border border-rule px-3 text-small text-graphite hover:border-graphite"
        >
          Search
          <span className="hidden font-pixel text-pixel-label sm:inline">⌘K</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/20 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-x-4 top-1/5 z-50 mx-auto max-w-dialog border border-rule bg-paper">
          <Dialog.Title className="sr-only">Search the design system</Dialog.Title>
          <Command label="Search" loop>
            <Command.Input
              placeholder="Color, notch, voice…"
              className="h-12 w-full border-b border-rule bg-transparent px-4 text-body outline-none placeholder:text-graphite"
            />
            <Command.List className="max-h-96 overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-center text-small text-graphite">Nothing matches.</Command.Empty>
              {index.map((page) => (
                <Command.Group
                  key={page.slug}
                  heading={page.title}
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:font-pixel [&_[cmdk-group-heading]]:text-pixel-label [&_[cmdk-group-heading]]:text-graphite"
                >
                  <Command.Item
                    value={`${page.title} ${page.description}`}
                    onSelect={() => go(page.slug)}
                    className="flex cursor-pointer items-baseline justify-between gap-4 px-3 py-2 data-[selected=true]:bg-paper-well"
                  >
                    <span className="shrink-0">{page.title}</span>
                    <span className="hidden truncate text-small text-graphite sm:block">{page.description}</span>
                  </Command.Item>
                  {page.headings.map((h) => (
                    <Command.Item
                      key={h.id}
                      value={`${page.title} ${h.text}`}
                      onSelect={() => go(page.slug, h.id)}
                      className="cursor-pointer px-3 py-2 pl-6 text-small data-[selected=true]:bg-paper-well"
                    >
                      {h.text}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
