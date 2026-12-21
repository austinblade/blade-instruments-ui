# Blade Instruments UI

The Blade Instruments design system. Small, sharp tools and notes from the workbench.

Foundations (principles, voice, color, type, space and shape, mark, cast) as a site, and a shadcn registry that other projects install the system from.

## Run it

```sh
pnpm install
pnpm dev
```

## How it's built

- **TanStack Start** on **Cloudflare Workers**, styled with **Tailwind** and shadcn conventions.
- **`tokens/tokens.json` is the single source of truth.** `pnpm tokens` generates `src/styles/blade-instruments/tokens.css` (brand variables, shadcn mapping, light and dark, fonts) and the registry: `registry.json` and `public/r/`. Don't edit the generated files.
- **Pages are MDX** in `content/<section>/<slug>.mdx`, in the order `content/sections.json` gives. One route, `src/routes/$section/$slug.tsx`, serves them all. What MDX can use without importing is in `src/components/docs/mdx-provider.tsx`: the foundations' specimens (`src/components/foundations/specimens.tsx`), the spec-sheet parts for component pages (`src/components/docs/spec-sheet.tsx`), every component and each component's demos.
- **Live examples** are a ` ```tsx example ` fence: `scripts/remark-example.ts` renders it as a Preview/Code pair from the one source.
- **The nav, search and `/llms.txt`** are generated from the MDX by `scripts/build-content-index.ts`.
- **The registry** has `theme` (colours, fonts and radius for any shadcn project), `standards` (the locked theme, base styles, `cn()`, Fontsource fonts and lint rules), `site` (the shared header, search, docs layout and brand), `design-review` (the agent skill for reviewing and finishing UI against the system) and one item per component.

## Use the theme

```sh
npx shadcn@latest add https://ui.bladeinstruments.com/r/theme.json
```

The theme sets colors, type stacks and square corners. Fonts (Instrument Sans, Newsreader, JetBrains Mono, Departure Mono, all OFL) are installed separately.

For the whole system in a Tailwind 4 project, with the fonts and the lint rules that enforce it:

```sh
npx shadcn@latest add https://ui.bladeinstruments.com/r/standards.json
```

For the agent design-review skill (installed to `.agents/skills/blade-design-review/`):

```sh
npx shadcn@latest add https://ui.bladeinstruments.com/r/design-review.json
```

## Deploy

```sh
pnpm deploy
```

Worker settings are in `cloudflare.config.ts`. The public URL is set in `src/lib/site.ts` and `registry.json` (`homepage`).

## Adding a component

1. Put the source in `src/components/ui/<name>.tsx`. It may import packages, `@/lib/utils`, other components and its own `@/lib` or `@/hooks` modules; `pnpm tokens` reads those imports to make its registry item.
2. Write its page at `content/components/<name>.mdx` (the frontmatter is also the registry item's title and description) and add the slug to `content/sections.json`. Every component, and any demos in `src/components/docs/demos/<name>.tsx`, can be used in MDX without importing.
3. Follow the foundations: ink fills the one primary button, vermilion is for destructive actions and emphasis, the notch only on objects and filled buttons, 1px rules, no radius, no shadows.

## License

Code: MIT. Fonts: SIL Open Font License 1.1.
