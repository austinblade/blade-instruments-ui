import * as React from 'react'
import { CheckIcon, PencilIcon, Undo2Icon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  applyChange,
  applyEdit,
  DiffView,
  DiffViewContent,
  DiffViewControls,
  DiffViewHeader,
  DiffViewLayoutToggle,
  DiffViewNavigation,
  DiffViewStat,
  DiffViewTitle,
  DiffViewToolbar,
  useDiffView,
} from '@/components/ui/diff-view'

// The examples on content/components/diff-view.mdx. A fence can only name
// components, so the texts are handed over by small wrappers.

const OLD = `import { db } from "./db"

export async function getUser(id: string) {
  const user = await db.user.findUnique({ where: { id } })
  if (!user) throw new Error("not found")
  return user
}

export async function listUsers() {
  return db.user.findMany()
}

export async function createUser(email: string, name: string) {
  return db.user.create({
    data: { email: normalizeEmail(email), name },
  })
}

function normalizeEmail(email: string) {
  const trimmed = email.trim()
  return trimmed.toLowerCase()
}
`

// normalizeEmail moves to the top: a moved block, linked to where it went.
const NEW = `import { db } from "./db"
import { NotFoundError } from "./errors"

function normalizeEmail(email: string) {
  const trimmed = email.trim()
  return trimmed.toLowerCase()
}

export async function getUser(id: string) {
  const user = await db.user.findUnique({ where: { id } })
  if (!user) throw new NotFoundError("user", id)
  return user
}

export async function listUsers({ take = 50 } = {}) {
  return db.user.findMany({ take, orderBy: { createdAt: "desc" } })
}

export async function createUser(email: string, name: string) {
  return db.user.create({
    data: { email: normalizeEmail(email), name },
  })
}
`

const ERRORS = `export class NotFoundError extends Error {
  constructor(kind: string, id: string) {
    super(\`\${kind} \${id} not found\`)
  }
}
`

const LEGACY = `// Superseded by users.ts.
export const findUser = (id: string) => getUser(id)
`

const TEXTS = {
  users: { old: OLD, new: NEW, path: 'src/users.ts' },
  'new-file': { old: '', new: ERRORS, path: 'src/errors.ts' },
  deleted: { old: LEGACY, new: '', path: 'src/legacy.ts' },
  unchanged: { old: OLD, new: OLD, path: 'src/db.ts' },
}

/** A `DiffView` with one of the example files' two texts and its path. */
export function DiffViewExample({
  file = 'users',
  ...props
}: Omit<React.ComponentProps<typeof DiffView>, 'oldText' | 'newText'> & { file?: keyof typeof TEXTS }) {
  const texts = TEXTS[file]
  return <DiffView oldText={texts.old} newText={texts.new} path={texts.path} {...props} />
}

/** A control of the caller's own, reading the view's state. */
export function EditActiveChange() {
  const { active, diff, editable, editing, startEdit } = useDiffView()
  const change = diff.changes[active]
  return (
    <Button
      variant="outline"
      size="sm"
      disabled={!editable || !change || editing !== null}
      onClick={() => change && startEdit(change)}
    >
      <PencilIcon />
      Edit change
    </Button>
  )
}

export function DiffViewCustomHeaderDemo() {
  const [text, setText] = React.useState(NEW)
  return (
    <DiffView
      variant="outline"
      className="h-96 w-full"
      oldText={OLD}
      newText={text}
      path="src/users.ts"
      onNewTextChange={setText}
    >
      <DiffViewHeader>
        <DiffViewNavigation />
        <DiffViewTitle />
        <DiffViewToolbar>
          <EditActiveChange />
          <DiffViewLayoutToggle />
        </DiffViewToolbar>
      </DiffViewHeader>
      <DiffViewContent />
    </DiffView>
  )
}

export function DiffViewEditableDemo() {
  const [state, setState] = React.useState({ text: NEW, history: [] as string[] })
  return (
    <DiffView
      variant="outline"
      className="h-96 w-full"
      oldText={OLD}
      newText={state.text}
      path="src/users.ts"
      onNewTextChange={(text) => setState((current) => ({ text, history: [...current.history, current.text] }))}
    >
      <DiffViewHeader>
        <DiffViewTitle />
        <DiffViewStat />
        <DiffViewToolbar>
          <DiffViewControls />
          <Button
            variant="ghost"
            size="sm"
            disabled={!state.history.length}
            onClick={() =>
              setState((current) => ({
                text: current.history.at(-1) ?? current.text,
                history: current.history.slice(0, -1),
              }))
            }
          >
            <Undo2Icon />
            Undo
          </Button>
        </DiffViewToolbar>
      </DiffViewHeader>
      <DiffViewContent />
    </DiffView>
  )
}

export function DiffViewReviewDemo() {
  const [texts, setTexts] = React.useState({ old: OLD, new: NEW })
  const done = texts.old === texts.new
  return (
    <DiffView
      variant="outline"
      className="h-96 w-full"
      oldText={texts.old}
      newText={texts.new}
      path="src/users.ts"
      saveEditLabel="Accept edit"
      onEdit={(change, lines, diff) => {
        const next = applyEdit(diff, change, lines, { accept: true })
        setTexts({ old: next.oldText, new: next.newText })
      }}
      changeActions={(change, diff, { edit, editing }) =>
        editing ? null : (
          <>
            <Button variant="ghost" size="sm" onClick={edit}>
              <PencilIcon />
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const next = applyChange(diff, change, 'reject')
                setTexts({ old: next.oldText, new: next.newText })
              }}
            >
              <XIcon />
              Reject
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const next = applyChange(diff, change, 'accept')
                setTexts({ old: next.oldText, new: next.newText })
              }}
            >
              <CheckIcon />
              Accept
            </Button>
          </>
        )
      }
    >
      <DiffViewHeader>
        <DiffViewTitle />
        <DiffViewStat />
        <DiffViewToolbar>
          <DiffViewNavigation />
          {done && (
            <Button variant="ghost" size="sm" onClick={() => setTexts({ old: OLD, new: NEW })}>
              Start over
            </Button>
          )}
        </DiffViewToolbar>
      </DiffViewHeader>
      <DiffViewContent />
    </DiffView>
  )
}
