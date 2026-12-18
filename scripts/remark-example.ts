// Turns a ```tsx example fence in MDX into <Example code="…"><Preview>…</Preview>```tsx…```</Example>.
// The example is written once: the fence is parsed as MDX for the live preview,
// and kept as a code block for the Code tab, so the two can't drift apart.
// The JSX can use anything the MDX components map provides (Button, icons).

type MdNode = { type: string; lang?: string | null; meta?: string | null; value?: string; children?: MdNode[] } & Record<string, unknown>
type Processor = { parse: (source: string) => MdNode }

// JSX on consecutive lines parses as one paragraph of inline elements. Lift
// them out (dropping the whitespace between) so each is its own flex item.
// The same goes inside nested JSX: a fence is JSX, not prose, so a paragraph
// anywhere in it is an artefact (and a <p> inside an <h3> or a <button>).
const unwrap = (nodes: MdNode[]): MdNode[] =>
  nodes.flatMap((n) => {
    if (n.type === 'paragraph') return (n.children ?? []).filter((c) => c.type !== 'text' || c.value?.trim())
    if (n.type === 'mdxJsxFlowElement' && n.children) return [{ ...n, children: unwrap(n.children) }]
    return [n]
  })

// Typed loosely so this file needs no unified or mdast types of its own: `this`
// is the MDX processor, so parse() understands JSX.
export default function remarkExample(this: unknown) {
  const parse = (source: string) => (this as Processor).parse(source)
  return (root: unknown) => {
    const tree = root as MdNode
    const walk = (node: MdNode) => {
      if (!node.children) return
      node.children = node.children.map((child) => {
        if (child.type !== 'code' || !child.meta?.split(/\s+/).includes('example')) {
          walk(child)
          return child
        }
        const code = child.value ?? ''
        return {
          type: 'mdxJsxFlowElement',
          name: 'Example',
          attributes: [{ type: 'mdxJsxAttribute', name: 'code', value: code }],
          children: [
            { type: 'mdxJsxFlowElement', name: 'Preview', attributes: [], children: unwrap(parse(code).children ?? []) },
            { type: 'code', lang: child.lang, meta: null, value: code },
          ],
        }
      })
    }
    walk(tree)
  }
}
