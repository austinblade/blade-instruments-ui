import type { ThemeRegistration } from 'shiki'

// The one shiki theme, and it holds no colours: every value is a `--syntax-*`
// token from driver-ds.css, so highlighted code follows the light/dark mode and
// the palette the way the rest of the page does, from a single render. Shiki
// passes a `var()` through untouched (its own css-variables theme relies on
// it); what it cannot do is mix or dim one, so nothing here asks it to.
//
// Scopes after the One themes, so a palette's swatches land on the roles its
// own editor theme gives them.

const v = (token: string) => `var(--syntax-${token})`

export const syntaxTheme: ThemeRegistration = {
  name: 'driver-ds',
  type: 'dark',
  colors: {
    'editor.foreground': 'var(--foreground)',
    'editor.background': 'var(--background)',
  },
  fg: 'var(--foreground)',
  bg: 'var(--background)',
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.quoted.docstring'],
      settings: { foreground: v('comment'), fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.new',
        'keyword.operator.expression',
        'keyword.operator.logical.python',
        'variable.language',
      ],
      settings: { foreground: v('keyword') },
    },
    {
      scope: ['keyword.operator', 'punctuation'],
      settings: { foreground: 'var(--foreground)' },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call entity.name.function',
        'variable.function',
        'markup.underline.link',
        'string.other.link',
      ],
      settings: { foreground: v('function') },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'entity.name.namespace',
        'entity.other.inherited-class',
        'support.type',
        'support.class',
        'storage.type.primitive',
        'storage.type.built-in',
      ],
      settings: { foreground: v('type') },
    },
    {
      scope: ['string', 'markup.inline.raw', 'markup.fenced_code', 'punctuation.definition.string'],
      settings: { foreground: v('string') },
    },
    {
      scope: ['string.regexp', 'constant.character.escape', 'punctuation.definition.template-expression'],
      settings: { foreground: v('type') },
    },
    {
      scope: [
        'constant',
        'constant.numeric',
        'constant.language',
        'support.constant',
        'variable.other.constant',
        'entity.other.attribute-name',
        'variable.parameter',
      ],
      settings: { foreground: v('constant') },
    },
    {
      scope: [
        'entity.name.tag',
        'support.type.property-name',
        'meta.object-literal.key',
        'variable.other.property',
        'variable.other.object.property',
        'entity.name.tag.yaml',
        'markup.heading',
        'entity.name.section',
      ],
      settings: { foreground: v('property') },
    },
    { scope: ['markup.heading', 'markup.bold'], settings: { fontStyle: 'bold' } },
    { scope: 'markup.italic', settings: { fontStyle: 'italic' } },
    { scope: ['markup.inserted', 'meta.diff.header.to-file'], settings: { foreground: 'var(--success)' } },
    { scope: ['markup.deleted', 'meta.diff.header.from-file'], settings: { foreground: 'var(--destructive)' } },
    { scope: 'invalid', settings: { foreground: 'var(--destructive)' } },
  ],
}
