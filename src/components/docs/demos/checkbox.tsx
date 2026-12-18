import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

// Demos for content/components/checkbox.mdx.

const topics = ['Releases', 'Security advisories', 'Weekly digest']

export function CheckboxTopics() {
  const [selected, setSelected] = React.useState<string[]>(['Releases'])
  return (
    <div className="grid gap-3">
      {topics.map((topic) => (
        <Label key={topic} variant="inline">
          <Checkbox
            checked={selected.includes(topic)}
            onCheckedChange={(checked) =>
              setSelected((current) => (checked ? [...current, topic] : current.filter((t) => t !== topic)))
            }
          />
          {topic}
        </Label>
      ))}
      <p className="text-small text-muted-foreground" aria-live="polite">
        {selected.length} selected
      </p>
    </div>
  )
}

export function CheckboxSelectAll() {
  const [selected, setSelected] = React.useState<string[]>(['Releases'])
  const all = selected.length === topics.length ? true : selected.length === 0 ? false : 'indeterminate'
  return (
    <div className="grid gap-3">
      <Label variant="inline">
        <Checkbox checked={all} onCheckedChange={() => setSelected(all === true ? [] : topics)} />
        All topics
      </Label>
      <div className="grid gap-3 pl-6">
        {topics.map((topic) => (
          <Label key={topic} variant="inline">
            <Checkbox
              checked={selected.includes(topic)}
              onCheckedChange={(checked) =>
                setSelected((current) => (checked ? [...current, topic] : current.filter((t) => t !== topic)))
              }
            />
            {topic}
          </Label>
        ))}
      </div>
    </div>
  )
}
