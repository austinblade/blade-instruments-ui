import type { ReactNode } from 'react'
import { Tabs } from 'radix-ui'
import { cn } from '@/lib/utils'
import { SITE_URL } from '@/lib/site'
import { Command, PixelLabel, useCopy } from '@/components/site/copy'

// The parts of a component page (a spec sheet): install line, the bench (a
// measured drawing beside its spec), examples, every state, sizes, rules and the props.
// Each component's page composes these in content/components/<name>.mdx.

export function Install({ item }: { item: string }) {
  return <Command>{`npx shadcn add ${SITE_URL}/r/${item}.json`}</Command>
}

/** The live half of an example. remark-example wraps the fence's JSX in it. */
export function Preview({ children }: { children?: ReactNode }) {
  return <>{children}</>
}

const tab = 'py-3 font-pixel text-pixel-label text-graphite hover:text-ink data-[state=active]:text-ink'

/**
 * An example with Preview and Code tabs. Write it in MDX as a ```tsx example
 * fence; scripts/remark-example.ts turns that into this, with the parsed JSX as
 * the Preview child and the highlighted fence as the code.
 */
export function Example({ code, children }: { code: string; children?: ReactNode }) {
  const { copied, copy } = useCopy()
  const parts = Array.isArray(children) ? children : [children]
  const preview = parts.find((c) => isPreview(c))
  const source = parts.filter((c) => !isPreview(c))
  return (
    <Tabs.Root defaultValue="preview" className="border">
      <div className="flex items-center gap-4 border-b px-4">
        <Tabs.List aria-label="Example" className="mr-auto flex gap-4">
          <Tabs.Trigger value="preview" className={tab}>
            PREVIEW
          </Tabs.Trigger>
          <Tabs.Trigger value="code" className={tab}>
            CODE
          </Tabs.Trigger>
        </Tabs.List>
        <button type="button" onClick={() => copy(code)} className={tab} aria-live="polite">
          {copied ? 'COPIED' : 'COPY'}
        </button>
      </div>
      <Tabs.Content value="preview" className="flex flex-wrap items-center justify-center gap-2 p-8 grid-dots">
        {preview}
      </Tabs.Content>
      <Tabs.Content value="code">{source}</Tabs.Content>
    </Tabs.Root>
  )
}
const isPreview = (c: ReactNode) => typeof c === 'object' && c !== null && 'type' in c && c.type === Preview

/** A measured drawing on a dot grid, beside the tokens it is built from. */
export function Bench({
  caption,
  spec,
  children,
}: {
  caption: string
  /** [label, token, value]: HEIGHT, h-10, 40. */
  spec: [string, string, string][]
  children: ReactNode
}) {
  return (
    <section className="!mt-8 grid border md:grid-cols-[minmax(0,1fr)_240px]" aria-label="Anatomy">
      <div className="relative flex h-80 items-center justify-center overflow-hidden border-b grid-dots md:border-r md:border-b-0">
        {children}
        <PixelLabel className="absolute bottom-2 left-3">{caption}</PixelLabel>
      </div>
      <div className="p-4">
        <PixelLabel>SPEC</PixelLabel>
        <dl className="mt-3 grid grid-cols-[80px_minmax(0,1fr)] gap-y-3">
          {spec.map(([label, token, value]) => (
            <div key={label} className="contents">
              <dt className="font-pixel text-pixel-label text-graphite">{label}</dt>
              <dd className="font-mono text-code">
                {token} <span className="text-graphite">· {value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** A dimension line in vermilion, with end ticks and its value (above it, or below). */
export function Dim({
  label,
  vertical,
  below,
  className,
}: {
  label?: string
  vertical?: boolean
  below?: boolean
  className?: string
}) {
  return vertical ? (
    <span
      className={cn(
        'relative block border-l border-vermilion',
        'before:absolute before:top-0 before:-left-1 before:w-2 before:border-t before:border-vermilion',
        'after:absolute after:bottom-0 after:-left-1 after:w-2 after:border-t after:border-vermilion',
        className,
      )}
    >
      <span className="absolute top-1/2 right-3 -translate-y-1/2 font-pixel text-pixel-label text-vermilion">{label}</span>
    </span>
  ) : (
    <span
      className={cn(
        'relative block border-t border-vermilion',
        'before:absolute before:-top-1 before:left-0 before:h-2 before:border-l before:border-vermilion',
        'after:absolute after:-top-1 after:right-0 after:h-2 after:border-l after:border-vermilion',
        className,
      )}
    >
      <span
        className={cn(
          'absolute right-0 left-0 text-center font-pixel text-pixel-label text-vermilion',
          below ? 'top-2' : 'bottom-2',
        )}
      >
        {label}
      </span>
    </span>
  )
}

/**
 * Every variant in every state, drawn live. `render` gets the state's name;
 * hover, focus and pressed are held with data-force (see src/styles/app.css).
 * The specimens are inert: a picture of the states, not thirty extra tab stops.
 * The table's labels stay readable.
 */
export function StateMatrix<V extends string, S extends string>({
  states,
  variants,
  render,
}: {
  states: readonly S[]
  variants: readonly V[]
  render: (variant: V, state: S) => ReactNode
}) {
  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Variant</th>
            {states.map((s) => (
              <th key={s}>{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {variants.map((v) => (
            <tr key={v}>
              <td className="!align-middle">
                <code>{v}</code>
              </td>
              {states.map((s) => (
                <td key={s} className="!py-4 !align-middle">
                  <div inert>{render(v, s)}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** One card per size: the specimen, its name, its tokens and when to use it. */
export function SizeCards({ sizes }: { sizes: { name: string; tokens: string; use: string; specimen: ReactNode }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {sizes.map((s) => (
        <div key={s.name} className="flex flex-col gap-4 border p-4">
          <div className="flex flex-wrap items-center gap-2">{s.specimen}</div>
          <div>
            <code>{s.name}</code>
            <PixelLabel className="mt-1 block">{s.tokens}</PixelLabel>
            <p className="mt-2 text-small text-graphite">{s.use}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Numbered rules, each with a live example. */
export function Rules({ rules }: { rules: { text: string; example: ReactNode }[] }) {
  return (
    <ol className="!list-none !p-0 border-t">
      {rules.map((r, i) => (
        <li
          key={r.text}
          className="!mt-0 grid grid-cols-[24px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b py-4 sm:grid-cols-[24px_minmax(0,1fr)_auto]"
        >
          <span className="font-pixel text-pixel-label text-vermilion">{String(i + 1).padStart(2, '0')}</span>
          <span>{r.text}</span>
          <div className="col-start-2 flex flex-wrap gap-2 sm:col-start-3 sm:justify-end">{r.example}</div>
        </li>
      ))}
    </ol>
  )
}

/** Every prop with all of its options, its default and what it is for. */
export function PropsTable({
  props,
}: {
  props: { name: string; options: string[]; default?: string; description: string }[]
}) {
  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>What it does</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name}>
              <td>
                <code>{p.name}</code>
              </td>
              <td className="w-40">
                <span className="flex flex-wrap gap-x-2 gap-y-1">
                  {p.options.map((o) => (
                    <code key={o} className="text-graphite">
                      {o}
                    </code>
                  ))}
                </span>
              </td>
              <td>{p.default ? <code className="text-graphite">{p.default}</code> : '—'}</td>
              <td className="w-48 text-graphite">{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
