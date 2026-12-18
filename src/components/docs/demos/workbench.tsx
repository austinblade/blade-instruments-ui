import type { ComponentProps, ReactNode } from 'react'
import { BotIcon, FileIcon, FilesIcon, GitBranchIcon, ListTreeIcon, SearchIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SidePanelContent, SidePanelHeader } from '@/components/ui/side-panel'
import { useWorkbench, WorkbenchProvider, type WorkbenchView } from '@/components/ui/workbench'

// The examples on content/components/workbench.mdx.

export { PinIcon, SettingsIcon } from 'lucide-react'

const FILES = ['app.tsx', 'main.tsx', 'routes.ts', 'styles.css']
const CHANGES = ['app.tsx', 'routes.ts']

function Note({ children }: { children: ReactNode }) {
  return <p className="px-4 pb-4 text-small text-muted-foreground">{children}</p>
}

// The views every example shows: what a page passes as `views`.
const views: WorkbenchView[] = [
  {
    id: 'files',
    label: 'Files',
    icon: <FilesIcon />,
    shortcut: '⇧⌘E',
    content: (
      <>
        <SidePanelHeader title="Files" />
        <SidePanelContent>
          <ul className="flex flex-col px-2 pb-2 text-small">
            {FILES.map((file) => (
              <li key={file} className="flex h-8 items-center gap-2 px-2">
                <FileIcon className="size-4 text-muted-foreground" />
                {file}
              </li>
            ))}
          </ul>
        </SidePanelContent>
      </>
    ),
  },
  {
    id: 'search',
    label: 'Search',
    icon: <SearchIcon />,
    shortcut: '⇧⌘F',
    content: (
      <>
        <SidePanelHeader title="Search" />
        <div className="px-3">
          <Input placeholder="Search files" aria-label="Search files" />
        </div>
      </>
    ),
  },
  {
    id: 'changes',
    label: 'Changes',
    icon: <GitBranchIcon />,
    badge: CHANGES.length,
    badgeLabel: `${CHANGES.length} changed files`,
    content: (
      <>
        <SidePanelHeader title="Changes" />
        <Note>{CHANGES.join(', ')} changed.</Note>
      </>
    ),
  },
  {
    id: 'assistant',
    label: 'Assistant',
    icon: <BotIcon />,
    badge: true,
    badgeLabel: 'New reply',
    content: (
      <>
        <SidePanelHeader title="Assistant" />
        <Note>Ask about the open file.</Note>
      </>
    ),
  },
  {
    id: 'outline',
    label: 'Outline',
    icon: <ListTreeIcon />,
    content: (
      <>
        <SidePanelHeader title="Outline" />
        <Note>No symbols in this file.</Note>
      </>
    ),
  },
]

/**
 * A `WorkbenchProvider` with the example views, and ⌘B left to the page's own
 * sidebar. A fence can only name components, not data.
 */
export function WorkbenchExample(props: Omit<ComponentProps<typeof WorkbenchProvider>, 'views'>) {
  return <WorkbenchProvider views={views} shortcuts={false} {...props} />
}

/** The page between the two sides, reading and driving them with `useWorkbench`. */
export function WorkbenchExampleEditor() {
  const { open, view, toggle, overlay } = useWorkbench()
  const side = (name: 'left' | 'right') => (open[name] ? view[name] || 'empty' : 'closed')
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center text-small text-muted-foreground">
      <p>
        Left: {side('left')} · Right: {side('right')}
        {overlay && ' · sheets'}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => toggle('left')}>
          Toggle left
        </Button>
        <Button variant="outline" size="sm" onClick={() => toggle('right')}>
          Toggle right
        </Button>
      </div>
    </div>
  )
}
