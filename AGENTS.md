# AGENTS.md

## Standards are enforced, not suggested

`tokens/tokens.json` is the single source of truth. `pnpm tokens` generates `src/styles/blade-instruments/tokens.css`, which resets Tailwind's default scales and declares only our tokens. So a class outside the standards generates no CSS, and the lint rules in `eslint.blade-instruments.js` fail on it.

- **Spacing** (padding, margin, gap, inset) is the scale only: steps `0 px 1 2 3 4 6 8 12 16 24` (4 to 96px). `p-5` and `gap-10` don't exist.
- **Sizes** (`w-`, `h-`, `size-`, and the limits `min-w-`, `min-h-`, `max-w-`, `max-h-`) are any whole 4px step from 1 to 96. Frames are named: `max-w-page`, `max-w-measure` and so on.
- **Breakpoints** are `sm: md: lg: xl:` (640/768/1024/1280), mobile-first. Every page must work at 320px with no sideways scroll. `2xl:` and `min-[...]:` don't exist; if something doesn't fit at 320px, step it down below `sm:`.
- **Type** is the `text-*` styles, in weights `font-normal` and `font-medium`. No `leading-*`, and the only tracking is `tracking-tight`, for the wordmark.
- **Color** is the tokens only: no palette colours, no `white` or `black`, no hex.
- **Shape**: square corners, 1px borders, no shadows.
- **No arbitrary values** except `grid-cols-[...]` templates. No inline styles, except in `src/components/foundations/specimens.tsx`, which draws the tokens themselves.

If the design needs a value the system doesn't have, add it to `tokens/tokens.json` with a usage line, then run `pnpm tokens`. Don't disable a rule to get round it.

## Other sites install this one

`pnpm tokens` also writes the shadcn registry (`registry.json`, served from `public/r/`). Its items are what other Blade Instruments sites, such as blade-instruments-ai, install with `shadcn add`:

- `theme`: colours, fonts and radius for any shadcn project.
- `standards`: `src/styles/blade-instruments/`, `src/lib/utils.ts` (`cn()`, generated so tailwind-merge knows the type styles), `eslint.blade-instruments.js` and the Fontsource packages.
- `site`: `src/components/site/` and the plate SVGs.
- `design-review`: `.agents/skills/blade-design-review/` (`SKILL.md` and the generated `references/system.md`).
- One item per component in `src/components/ui/`, generated from the file's imports and its page's frontmatter.

So those files must stay generic: no imports from `src/lib/site.ts` or anything else this site owns. They take their data as props. Site-specific styles go in `src/styles/app.css`, site-specific lint exceptions in `eslint.config.js`.
