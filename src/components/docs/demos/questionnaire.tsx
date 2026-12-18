import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

// The questionnaire on content/components/questionnaire.mdx.

const items = [
  {
    name: 'role',
    required: true,
    choices: [{ value: 'engineering' }, { value: 'design' }, { value: 'product' }, { value: 'other' }],
  },
  { name: 'tools', choices: [{ value: 'figma' }, { value: 'linear' }, { value: 'notion' }] },
  { name: 'email' },
]

export function QuestionnaireDemo({ shortcuts = 'letters' }: { shortcuts?: 'letters' | 'numbers' }) {
  const [sent, setSent] = React.useState<string | null>(null)

  if (sent !== null) {
    return (
      <div className="flex w-full flex-col items-start gap-2 text-small" role="status">
        <p>Thanks. Your answers are in.</p>
        <p className="font-mono text-code text-muted-foreground">{sent}</p>
      </div>
    )
  }

  return (
    <Questionnaire
      items={items}
      shortcuts={shortcuts}
      className="max-w-lede"
      onSubmit={(event) => {
        // A real form would post these; here they're shown instead.
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(new URLSearchParams(data as unknown as Record<string, string>).toString())
      }}
    >
      <QuestionnaireProgress />

      <QuestionnaireItem name="role" required>
        <QuestionnaireTitle>What do you work on?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick the closest match.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="engineering">Engineering</QuestionnaireChoice>
          <QuestionnaireChoice value="design">Design</QuestionnaireChoice>
          <QuestionnaireChoice value="product">Product</QuestionnaireChoice>
          <QuestionnaireChoice value="other">Something else</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>Choose one to continue.</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="tools" multiple>
        <QuestionnaireTitle>Which tools do you use every day?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="figma">
            Figma
            <QuestionnaireChoiceDescription>Design and prototyping</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="linear">
            Linear
            <QuestionnaireChoiceDescription>Issue tracking</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="notion">
            Notion
            <QuestionnaireChoiceDescription>Docs and wikis</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>

      <QuestionnaireItem name="email">
        <QuestionnaireTitle>Where should we send the results?</QuestionnaireTitle>
        <QuestionnaireInput type="email" aria-label="Email" placeholder="jane@example.com" />
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
