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
- **Foundation pages are MDX** in `content/foundations/`. Interactive specimens live in `src/components/foundations/specimens.tsx` and are available in MDX without imports.
- **Search and `/llms.txt`** are generated from the MDX by `scripts/build-content-index.ts`.
- **The registry** has three items: `theme` (colours, fonts and radius for any shadcn project), `standards` (the locked theme, base styles, Fontsource fonts and lint rules) and `site` (the shared header, search, docs layout and brand).

## Use the theme

```sh
npx shadcn@latest add https://ui.bladeinstruments.com/r/theme.json
```

The theme sets colors, type stacks and square corners. Fonts (Instrument Sans, Newsreader, JetBrains Mono, Departure Mono, all OFL) are installed separately.

For the whole system in a Tailwind 4 project, with the fonts and the lint rules that enforce it:

```sh
npx shadcn@latest add https://ui.bladeinstruments.com/r/standards.json
```

## Deploy

```sh
pnpm deploy
```

Worker settings are in `cloudflare.config.ts`. The public URL is set in `src/lib/site.ts` and `registry.json` (`homepage`).

## Adding a component

1. Put the source in `registry/` and add an item to `registry.json`.
2. Add its page under `src/routes/components/`.
3. Follow the foundations: ink as primary, vermilion (`signal`) only for the single loudest action, the notch only on objects and the one primary action, 1px rules, no radius, no shadows.

## License

Code: MIT. Fonts: SIL Open Font License 1.1.
