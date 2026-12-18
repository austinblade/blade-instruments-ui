import * as React from 'react'

import { cn } from '@/lib/utils'
import { Field, FieldContent, FieldError, FieldLabel } from '@/components/ui/field'
import { InfoTip } from '@/components/ui/info-tip'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

/**
 * One setting, drawn the one way every setting is: its label and the info
 * icon holding its definition, the control, and a one-line summary of what it
 * does now — replaced by the refusal when a save is refused, so the reason
 * sits under the value that caused it.
 *
 * `beside` puts the control before the label, as a switch sits; `below` puts
 * it under the head row, as a field does. Children are the settings that
 * depend on this one, indented under it; `alsoChanged` says which of them a
 * save just moved.
 */
function SettingRow({
  id,
  label,
  definition,
  summary,
  refusal,
  control,
  layout = 'below',
  disabled,
  alsoChanged,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<'div'>, 'id'> & {
  /** The control's id, which the label names. */
  id: string
  label: string
  /** The full explanation, behind the info icon. */
  definition: React.ReactNode
  /** One line, always visible: what the setting does now. */
  summary: React.ReactNode
  /** Why the last save was refused; shown in place of the summary. */
  refusal?: string
  control: React.ReactNode
  layout?: 'beside' | 'below'
  disabled?: boolean
  /** The labels of other settings a save moved, said under this one. */
  alsoChanged?: string[]
}) {
  const head = (
    <div className="relative flex items-center gap-1">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <InfoTip label={label}>{definition}</InfoTip>
    </div>
  )
  const note = refusal ? (
    <FieldError data-slot="setting-refusal">{refusal}</FieldError>
  ) : (
    <p id={`${id}-summary`} data-slot="setting-summary" className="text-small text-muted-foreground">
      {summary}
    </p>
  )

  return (
    <div
      data-slot="setting-row"
      data-setting={id}
      data-refused={refusal ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      className={cn('flex flex-col gap-3', className)}
      {...props}
    >
      {layout === 'beside' ? (
        <Field
          orientation="horizontal"
          data-invalid={refusal ? true : undefined}
          data-disabled={disabled ? true : undefined}
        >
          {control}
          <FieldContent className="min-w-0 gap-1">
            {head}
            {note}
          </FieldContent>
        </Field>
      ) : (
        <Field data-invalid={refusal ? true : undefined} data-disabled={disabled ? true : undefined}>
          {head}
          {control}
          {note}
        </Field>
      )}
      {alsoChanged?.length ? (
        <p data-slot="setting-also-changed" role="status" className="text-small text-muted-foreground">
          Also changed: {alsoChanged.join(', ')}
        </p>
      ) : null}
      {children ? (
        <div data-slot="setting-dependents" className="flex flex-col gap-6 border-l border-rule pl-4">
          {children}
        </div>
      ) : null}
    </div>
  )
}

/**
 * A typed value: a draft until it leaves the field, because saving a
 * keystroke at a time would refuse every half-typed value on the way. It
 * commits on blur, and on Enter when it is one line; a commit that rejects
 * keeps the draft, so the refusal is read beside what was typed.
 */
function SettingText({
  value,
  onCommit,
  multiline,
  rows = 3,
  className,
  ...props
}: Omit<React.ComponentProps<'input'>, 'value' | 'onChange'> & {
  value: string
  /** Save the text; reject to refuse it. */
  onCommit(text: string): unknown
  multiline?: boolean
  rows?: number
}) {
  const [draft, setDraft] = React.useState<string>()
  const commit = () => {
    if (draft === undefined || draft === value) return
    Promise.resolve(onCommit(draft)).then(
      () => setDraft(undefined),
      () => {},
    )
  }
  const shared = {
    value: draft ?? value,
    className: cn('font-mono', className),
    onBlur: commit,
  }

  return multiline ? (
    <Textarea
      {...(props as React.ComponentProps<'textarea'>)}
      {...shared}
      rows={rows}
      onChange={(e) => setDraft(e.target.value)}
    />
  ) : (
    <Input
      {...props}
      {...shared}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit()
        props.onKeyDown?.(e)
      }}
    />
  )
}

export { SettingRow, SettingText }
