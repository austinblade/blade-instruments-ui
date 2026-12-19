import { colorByName, contrast, tokens, type ColorToken } from '@/lib/tokens'
import { cast } from '@/lib/cast'
import { Sprite } from '@/components/site/sprite'
import { PixelLabel, useCopy } from '@/components/site/copy'
import { cn } from '@/lib/utils'

const paper = colorByName['paper'].value

/* ---------- Principles ---------- */

const principles = [
  ['Useful first', 'Every element has to justify being there. If it doesn’t help, it goes.'],
  ['Quiet surface, playful details', 'Layouts stay calm and restrained. The fun comes in small moments: a character, a hover state, one pixel out of place on purpose.'],
  ['Honest', 'Show the real work, its real state, and real limitations. No hype.'],
  ['Visibly handmade', 'The 4px pixel grid is a structure you can see, not decoration added on top.'],
  ['Built to last', 'Choices should still look right in ten years, not just on launch day.'],
]

export function Principles() {
  return (
    <ol className="!mt-6 !list-none !p-0 border-t border-rule">
      {principles.map(([title, body], i) => (
        <li key={title} className="!mt-0 grid grid-cols-[48px_1fr] gap-4 border-b border-rule py-6 !max-w-none">
          <span className="font-pixel text-pixel-large text-graphite">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <div className="text-subhead">{title}</div>
            <p className="mt-1 max-w-measure text-graphite">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function CatalogExample() {
  return (
    <div className="!mt-6 grid gap-4 sm:grid-cols-2">
      <div className="notch border border-rule bg-paper p-4">
        <PixelLabel className="text-vermilion">BI-03</PixelLabel>
        <div className="text-heading mt-1">tally</div>
        <p className="text-small text-graphite mt-1">Counts things in log files. One binary, no config.</p>
      </div>
      <div className="notch border border-rule bg-paper p-4">
        <PixelLabel>N-007 · 2026-12-18</PixelLabel>
        <div className="mt-1 font-serif text-heading font-normal">I was wrong about SQLite</div>
        <p className="text-small text-graphite mt-1">I spent a week assuming I’d outgrow it. I didn’t.</p>
      </div>
    </div>
  )
}

/* ---------- Voice ---------- */

export function VoiceExamples() {
  return (
    <div className="!mt-6 grid gap-4 md:grid-cols-2">
      <figure className="border border-rule p-4">
        <PixelLabel>INSTRUMENT README</PixelLabel>
        <div className="mt-3">
          <div className="font-medium">BI-03 tally</div>
          <p>Counts things in log files. One binary, no config.</p>
          <p className="text-graphite">It does not do dashboards. Pipe it into something that does.</p>
        </div>
      </figure>
      <figure className="border border-rule p-4">
        <PixelLabel>NOTE</PixelLabel>
        <div className="mt-3 font-serif text-prose">
          <div className="font-medium">N-007: I was wrong about SQLite</div>
          <p>I spent a week assuming I’d outgrow it. I didn’t. Here’s what I measured.</p>
        </div>
      </figure>
      <figure className="border border-rule p-4">
        <PixelLabel>POST</PixelLabel>
        <p className="mt-3">BI-03 tally is out. It counts things in log files, and that’s all it does.</p>
      </figure>
      <figure className="border border-rule p-4">
        <PixelLabel>CAST LINE</PixelLabel>
        <div className="mt-3 flex items-center gap-4">
          <Sprite rows={cast[1].sprite} scale={4} />
          <p>Cat. Breaks things on purpose. QA.</p>
        </div>
      </figure>
    </div>
  )
}

/* ---------- Color ---------- */

function Swatch({ t }: { t: ColorToken }) {
  const { copied, copy } = useCopy()
  const v = `var(--${t.name})`
  return (
    <button
      type="button"
      onClick={() => copy(v)}
      className="group flex h-full w-full flex-col justify-start text-left"
      aria-label={`Copy ${v}`}
    >
      <div className="grid h-24 grid-cols-2 border border-rule">
        <div style={{ background: t.value.light }} />
        <div style={{ background: t.value.dark }} />
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-medium">{t.name}</span>
        <PixelLabel className={cn(copied === v && 'text-ink')}>{copied === v ? 'COPIED' : 'COPY'}</PixelLabel>
      </div>
      <div className="font-mono text-code text-graphite">
        {t.value.light} · {t.value.dark}
      </div>
      <p className="mt-1 text-small text-graphite">{t.usage.split('. ')[0].replace(/\.$/, '')}.</p>
    </button>
  )
}

export function ColorGrid({ names }: { names: string[] }) {
  return (
    <div className="!mt-6 grid grid-cols-2 items-start gap-x-6 gap-y-8 md:grid-cols-3">
      {names.map((n) => (
        <Swatch key={n} t={colorByName[n]} />
      ))}
    </div>
  )
}

export function DataScale() {
  const steps = [
    ['celadon', 'Good', 92],
    ['straw', 'Caution', 24],
    ['vermilion', 'Bad', 6],
  ] as const
  return (
    <div className="!mt-6 grid gap-2 border border-rule p-4 font-mono text-code">
      {steps.map(([name, label, w]) => (
        <div key={name} className="grid grid-cols-[72px_1fr] items-center gap-3">
          <span className="text-graphite">{label}</span>
          <span className="h-2" style={{ width: `${w}%`, background: `var(--${name})` }} />
        </div>
      ))}
    </div>
  )
}

export function ContrastTable() {
  const rows = ['ink', 'graphite', 'vermilion', 'indigo', 'ochre', 'faint', 'celadon', 'straw', 'rose']
  const textOk = new Set(['ink', 'graphite', 'vermilion', 'indigo', 'ochre'])
  return (
    <table className="!mt-6">
      <thead>
        <tr>
          <th>Token</th>
          <th>Light</th>
          <th>Dark</th>
          <th>Use as text</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((n) => {
          const t = colorByName[n].value
          const l = contrast(t.light, paper.light)
          const d = contrast(t.dark, paper.dark)
          return (
            <tr key={n}>
              <td className="font-medium">{n}</td>
              <td className="font-mono">{l.toFixed(1)}:1</td>
              <td className="font-mono">{d.toFixed(1)}:1</td>
              <td className="text-graphite">{textOk.has(n)
                  ? 'Yes, both themes'
                  : n === 'faint'
                    ? 'Disabled text only'
                    : 'Dark mode only. Fill in light.'}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

const shadcnRows: [string, string][] = [
  ['background, card, popover', 'paper'],
  ['foreground, primary', 'ink'],
  ['primary-foreground', 'paper'],
  ['secondary, muted, accent', 'paper-well'],
  ['muted-foreground', 'graphite'],
  ['border, input', 'rule'],
  ['destructive, signal', 'vermilion'],
  ['ring', 'indigo'],
  ['chart-1 … chart-5', 'celadon, ochre, vermilion, indigo, rose'],
  ['radius', '0'],
]

export function ShadcnMap() {
  return (
    <table className="!mt-6">
      <thead>
        <tr>
          <th>shadcn</th>
          <th>Blade</th>
        </tr>
      </thead>
      <tbody>
        {shadcnRows.map(([a, b]) => (
          <tr key={a}>
            <td className="font-mono">{a}</td>
            <td>
              <span className="inline-flex items-center gap-2">
                {colorByName[b] && <span className="inline-block size-3 border border-rule" style={{ background: `var(--${b})` }} />}
                {b}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ---------- Type ---------- */

const families = [
  ['sans', 'Instrument Sans', 'Interface and instruments. Precise.', 'Counts things in log files.'],
  ['serif', 'Newsreader', 'Notes. Long reading.', 'I was wrong about SQLite.'],
  ['mono', 'JetBrains Mono', 'Code, commands, specs, tabular numbers.', '$ tally --by status'],
  ['pixel', 'Departure Mono', 'Catalog numbers and tiny labels.', 'BI-03 · N-007'],
] as const

const familyClass = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono', pixel: 'font-pixel' } as const

export function FontFamilies() {
  return (
    <div className="!mt-6 border-t border-rule">
      {families.map(([key, name, job, sample]) => (
        <div key={key} className="grid gap-2 border-b border-rule py-6 md:grid-cols-[200px_1fr]">
          <div>
            <div className="font-medium">{name}</div>
            <div className="font-mono text-code text-graphite">--font-{key}</div>
            <p className="mt-1 text-small text-graphite">{job}</p>
          </div>
          <div
            className={cn('self-center', familyClass[key], key === 'pixel' ? 'text-pixel-large' : 'text-note-title')}
          >
            {sample}
          </div>
        </div>
      ))}
    </div>
  )
}

export function TypeScale() {
  return (
    <div className="!mt-6 border-t border-rule">
      {tokens.type.groups.flatMap((g) =>
        g.styles.map((s) => (
          <div key={s.name} className="grid items-baseline gap-2 border-b border-rule py-4 md:grid-cols-[200px_1fr]">
            <div>
              <div className="font-mono text-code text-ink">text-{s.name}</div>
              <div className="font-mono text-code text-graphite">
                {parseInt(s.fontSize)}/{parseInt(s.lineHeight)} · {s.fontWeight}
                {s.letterSpacing ? ` · ${s.letterSpacing}` : ''}
              </div>
            </div>
            <div
              className="min-w-0 truncate"
              style={{
                fontFamily: tokens.type.families[g.family],
                fontSize: s.fontSize,
                lineHeight: s.lineHeight,
                fontWeight: s.fontWeight,
                letterSpacing: s.letterSpacing,
              }}
            >
              {s.sample}
            </div>
          </div>
        )),
      )}
    </div>
  )
}

/* ---------- Space and shape ---------- */

export function SpacingScale() {
  return (
    <div className="!mt-6 border-t border-rule">
      {tokens.spacing.tokens.map((t) => (
        <div key={t.name} className="grid grid-cols-[72px_80px_1fr] items-center gap-4 border-b border-rule py-3 md:grid-cols-[96px_96px_120px_1fr]">
          <span className="font-mono text-code">{t.name}</span>
          <span className="font-mono text-code text-graphite">
            {t.value} · {parseInt(t.value) / 4}
          </span>
          <span className="block h-4 bg-ink" style={{ width: t.value }} />
          <span className="hidden text-small text-graphite md:block">{t.usage}</span>
        </div>
      ))}
    </div>
  )
}

export function Breakpoints() {
  const rows = [
    { name: 'base', value: tokens.layout.minWidth.value, usage: 'The phone layout, and the narrowest width every page must work at.' },
    ...tokens.layout.breakpoints,
  ]
  return (
    <div className="!mt-6 border-t border-rule">
      {rows.map((b) => (
        <div key={b.name} className="grid grid-cols-[72px_80px_1fr] items-baseline gap-4 border-b border-rule py-3 md:grid-cols-[96px_96px_1fr]">
          <span className="font-mono text-code">{b.name === 'base' ? 'none' : `${b.name}:`}</span>
          <span className="font-mono text-code text-graphite">
            {b.name === 'base' ? '' : '≥ '}
            {b.value}
          </span>
          <span className="text-small text-graphite">{b.usage}</span>
        </div>
      ))}
    </div>
  )
}

export function DepthExample() {
  return (
    <div className="!mt-6 grid gap-4 md:grid-cols-2">
      <div className="border border-rule p-4">
        <PixelLabel>SURFACE</PixelLabel>
        <p className="mt-2">Paper with a 1px rule.</p>
      </div>
      <div className="border border-rule p-4">
        <PixelLabel>RECESSED</PixelLabel>
        <div className="mt-2 bg-paper-well px-3 py-2 font-mono text-code">$ tally --by status</div>
      </div>
    </div>
  )
}

export function NotchDemo() {
  return (
    <div className="!mt-6 grid gap-6 border border-rule p-6 md:grid-cols-[1fr_auto]">
      <div className="notch border border-rule bg-paper p-4">
        <PixelLabel className="text-vermilion">BI-03</PixelLabel>
        <div className="text-heading mt-1">tally</div>
        <p className="text-small text-graphite mt-1">An object: it gets the notch.</p>
      </div>
      <div className="flex flex-col items-start justify-center gap-3">
        <span className="notch bg-primary px-4 py-2 text-small text-primary-foreground">Install</span>
        <span className="border border-rule px-4 py-2 text-small">Copy</span>
        <PixelLabel>ONE PRIMARY ACTION</PixelLabel>
      </div>
    </div>
  )
}

/* ---------- Mark ---------- */

const markFiles = {
  wordmark: [
    ['wordmark-ink.svg', 'For light grounds', 'light'],
    ['wordmark-paper.svg', 'For dark grounds', 'dark'],
  ],
  plate: [
    ['bi-plate-ink.svg', 'Default avatar and favicon', 'light'],
    ['bi-plate-paper.svg', 'For dark grounds', 'dark'],
    ['bi-plate-vermilion.svg', 'Rare, loud moments', 'light'],
  ],
} as const

export function MarkGallery({ kind }: { kind: keyof typeof markFiles }) {
  return (
    <div className={cn('!mt-6 grid gap-4', kind === 'plate' ? 'sm:grid-cols-3' : 'md:grid-cols-2')}>
      {markFiles[kind].map(([file, note, ground]) => (
        <div key={file}>
          <div
            className="flex h-40 items-center justify-center border border-rule"
            style={{ background: ground === 'light' ? paper.light : paper.dark }}
          >
            <img src={`/brand/${file}`} alt="Blade Instruments" className={kind === 'plate' ? 'pixelated size-24' : 'w-3/4 max-w-mark'} />
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-mono text-code">{file}</span>
            <a href={`/brand/${file}`} download className="font-pixel text-pixel-label text-indigo underline underline-offset-2">
              SVG
            </a>
          </div>
          <p className="text-small text-graphite">{note}</p>
        </div>
      ))}
    </div>
  )
}

/* ---------- Cast ---------- */

export function CastGrid() {
  return (
    <div className="!mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
      {cast.map((m) => (
        <figure key={m.name}>
          <div className="flex h-44 flex-col items-center justify-center gap-4 border border-rule" style={{ background: paper.light }}>
            <Sprite rows={m.sprite} scale={8} label={m.name} />
          </div>
          <div className="flex h-16 items-center justify-center gap-4" style={{ background: paper.dark }}>
            <span className="dark contents">
              <Sprite rows={m.sprite} scale={4} />
            </span>
          </div>
          <figcaption className="mt-2">
            <div className="font-medium">{m.name}</div>
            <PixelLabel>{m.job.toUpperCase()}</PixelLabel>
            <p className="text-small text-graphite">{m.line}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
