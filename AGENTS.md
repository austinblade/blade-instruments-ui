# AGENTS.md

After changing anything, run `pnpm check` (tokens, types, lint) and fix every error. The pre-commit hook (`scripts/pre-commit.sh`) and `pnpm build` run it too, so neither a commit nor a deploy can ship a violation. `eslint-disable` comments are ignored and fail lint.

## Standards are enforced, not suggested

`tokens/tokens.json` is the single source of truth. `pnpm tokens` generates `src/styles/tokens.css`, which resets Tailwind's default scales and declares only our tokens. So a class outside the standards generates no CSS, and `eslint.config.js` fails on it.

- **Spacing** (padding, margin, gap, inset) is the scale only: steps `0 px 1 2 3 4 6 8 12 16 24` (4 to 96px). `p-5` and `gap-10` don't exist.
- **Sizes** (`w-`, `h-`, `size-`) are any whole 4px step from 1 to 96. Frames are named: `max-w-page`, `max-w-measure` and so on.
- **Type** is the `text-*` styles, in weights `font-normal` and `font-medium`. No `leading-*`, and the only tracking is `tracking-tight`, for the wordmark.
- **Color** is the tokens only: no palette colours, no `white` or `black`, no hex.
- **Shape**: square corners, 1px borders, no shadows.
- **No arbitrary values** except `grid-cols-[...]` templates. No inline styles, except in `src/components/foundations/specimens.tsx`, which draws the tokens themselves.

If the design needs a value the system doesn't have, add it to `tokens/tokens.json` with a usage line, then run `pnpm tokens`. Don't disable a rule to get round it.
