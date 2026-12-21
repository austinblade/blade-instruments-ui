<!-- Generated from tokens/tokens.json and content/foundations/*.mdx by pnpm tokens. Do not edit directly. -->
# Blade Instruments design system reference

## Principles

Blade Instruments is a one-person workshop. It makes small, sharp tools, open source and built by hand, and keeps notes on what it learns along the way. Each piece does one job well, says honestly what it is, and is made to last.

1. **Useful first** — Every element has to justify being there. If it doesn’t help, it goes.
2. **Quiet surface, playful details** — Layouts stay calm and restrained. The fun comes in small moments: a character, a hover state, one pixel out of place on purpose.
3. **Honest** — Show the real work, its real state, and real limitations. No hype.
4. **Visibly handmade** — The 4px pixel grid is a structure you can see, not decoration added on top.
5. **Built to last** — Choices should still look right in ten years, not just on launch day.

Play stays restrained. Teenage Engineering discipline, with Playdate-style pixel charm in small, deliberate doses. If something feels louder than that, it is.

Everything Blade Instruments puts out gets a catalog number.

| Kind | Format | Example | What it is |
|---|---|---|---|
| Instrument | `BI-NN` | `BI-03` tally | A tool. Open source, does one job. |
| Note | `N-NNN` | `N-007` I was wrong about SQLite | Research, opinions, learnings. |

- Numbers are assigned in order and never reused, including for retired work.
- The number always comes before the name, set in the pixel face at 11px in graphite. On a catalog card it can take vermilion.
- Instrument names are lowercase, because they are usually also the command. Note titles are in sentence case.

## Voice

READMEs, notes, posts, release notes and error messages all come from the same voice.

- **Plain.** Short words and short sentences. Jargon only when the reader already uses it.
- **Precise.** Specifics instead of adjectives. "Parses 2 GB in 4 seconds," not "blazingly fast."
- **Honest.** Say what it doesn't do. Known limits get their own section.
- **Dry warmth.** Humor is an understated aside, never a set-up joke. The written equivalent of one pixel out of place.

| | Instruments | Notes |
|---|---|---|
| Feels like | A good manual | A lab notebook |
| Person | Imperative ("Run it.") | First person ("I tried…") |
| Certainty | Definite | Allowed to be unsure or wrong |
| Structure | What it does, how to use it, specs, known limits | Question, what I tried, what I learned |

- Sentence case for every heading, button and post.
- Numbers as numerals: "3 files," not "three files."
- ISO dates: 2026-12-18.
- Catalog number before the name: `BI-03 tally`, `N-007`.
- No exclamation marks.
- No emoji. The pixel cast is the only "emoji."
- Contractions are fine: "it's," "doesn't," "I'd."

| Skip | Instead |
|---|---|
| revolutionary, game-changing, next-gen | Say what changed |
| seamless, effortless | Say what it does |
| blazingly fast, lightweight | Give the number |
| simply, just, easy | Cut it |
| powerful, robust | Name the capability |
| Emoji | A cast member, or nothing |

1. Could a stranger tell what it does from the first line?
2. Is there a number where there's an adjective?
3. Does it say what it doesn't do?
4. Would it still be fine to read in ten years?

## Color

The interface is nearly monochrome. A small shared set of calm accents, in the spirit of Sanzo Wada's *A Dictionary of Color Combinations*, is available to any piece wherever a color means something. Click any swatch to copy its variable.

- **Dark mode** uses graphite paper with a faint green cast and cream ink. Accents are lifted to hold up on the dark ground.
- **Vermilion is the loudest color, so it stays rare.** At most one action per view, plus the maker's pixel and real errors.
- **Text colors are ink, graphite, vermilion, indigo and straw.** In light mode, celadon and rose are fills and marks only, never text on paper.
- **Faint is for disabled text only**, where graphite already means inactive: a disabled tab beside graphite ones.
- **Behind a dialog, sheet or drawer, the page sits under the backdrop**, which darkens it in both themes.
- **Links are indigo with a 1px underline**, so they never depend on color alone.
- **Data runs celadon → straw → vermilion** for good → caution → bad. Label the steps too, as below, so the scale never hangs on color alone.

Every text pair passes WCAG AA (4.5:1) in both themes. Faint is the exception: it is only for disabled text, which WCAG exempts. Ratios are measured against paper and are calculated live from the tokens.

The brand maps onto shadcn's theme variables, so every shadcn component inherits it. Primary is ink. Vermilion is the separate `signal` role for the single loudest action on a page.

### Color tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| `paper` | `#F3EEE2` | `#1B1C19` | The ground. Cream in light, graphite in dark. Every page sits on paper. |
| `paper-well` | `#E9E2D2` | `#252621` | Recessed surfaces on paper: code blocks, command lines, inset panels. Never a raised card. |
| `ink` | `#2A2B38` | `#ECE7D9` | Primary text, headings, and the fill of the primary button. 12:1 on paper light, 13.9:1 dark. |
| `graphite` | `#66646C` | `#9A9A90` | Secondary text: captions, metadata, catalog numbers, supporting lines. 5.0:1 on paper light, 6.0:1 dark. |
| `rule` | `#DCD5C5` | `#32332E` | 1px hairlines and quiet borders. Decorative only: never the only thing marking a control's edge. |
| `vermilion` | `#AD4137` | `#E06A5C` | Emphasis and danger: destructive buttons, flags in commands, the maker's pixel, errors. Use sparingly. 5.1:1 on paper light, 5.2:1 dark; text in paper on a vermilion fill passes in both. |
| `celadon` | `#6F9A8D` | `#9CC2B6` | OK, done, healthy, and the default data color. In light mode it is a fill and mark color only (2.7:1): never body text on paper. |
| `straw` | `#8B6518` | `#C9A85A` | Warmth and caution: warnings as fills, marks and text, and mid-level data. 4.6:1 on paper light, 7.5:1 dark, and paper text on a straw fill passes in both. |
| `faint` | `#96938F` | `#66665E` | Disabled text where nothing else marks it, beside graphite neighbours: a disabled tab. Exempt from contrast minimums because it can't be used; never for anything that can. |
| `backdrop` | `#2A2B3833` | `#0F100E99` | The scrim behind dialogs, sheets and drawers. Ink at 20% in light; near-black at 60% in dark, so it darkens the page in both. |
| `highlight` | `#E9CF95` | `#5E5238` | Behind highlighted text in notes. Ink stays the text color: 9.2:1 light, 6.2:1 dark. |
| `indigo` | `#4F6286` | `#9AAAD0` | Links, always with a 1px underline in the same color. 5.3:1 on paper light, 7.4:1 dark. |
| `rose` | `#C99AA0` | `#D8AEB3` | Spare accent for character details and illustration. Fill only in light mode. |
| `pixel-outline` | `#2A2B38` | `#0F100E` | The 1px outline on cast characters. Darkens in dark mode so characters keep their silhouette. |

## Type

Four free, open-source (OFL) faces. Two weights only, 400 and 500: hierarchy comes from size and space, not boldness.

A 1.25 ratio. Every line height snaps to the 4px grid.

- **Departure Mono is only set at 11px or 22px**, its native pixel grid. At any other size it blurs.
- **Notes are set in prose** (Newsreader 19/32) at a maximum of 66 characters per line. Instrument pages can run wider.
- **Sentence case everywhere.** Departure Mono labels may be uppercase when they act as tags: `NEW`, `KNOWN LIMITS`.
- **Numbers in tables and specs** use JetBrains Mono so columns line up.

### Type styles

| Style | Size / Line | Weight | Usage |
|---|---|---|---|
| `text-hero` | 56px / 52px | 500 | The home page hero, from sm to md; below sm it steps down to display so it fits 320px. Nowhere else. |
| `text-hero-large` | 80px / 76px | 500 | The home page hero, from md up. Nowhere else. |
| `text-display` | 40px / 44px | 500 | Site headers and launch moments, and the home page hero below sm. One per page at most. |
| `text-heading` | 24px / 32px | 500 | Instrument names, page headings. |
| `text-subhead` | 20px / 28px | 500 | Section headings inside instrument pages. |
| `text-body` | 16px / 24px | 400 | Interface and instrument text. |
| `text-small` | 14px / 20px | 400 | Captions, helper text, metadata. Usually in graphite. |
| `text-note-title` | 32px / 36px | 400 | The title of a note. |
| `text-prose` | 19px / 32px | 400 | Body text of notes. Set at about 66 characters per line. |
| `text-code` | 14px / 20px | 400 | Commands, code, specs and numbers in tables. |
| `text-pixel-label` | 11px / 16px | 400 | Catalog numbers, tiny labels, status tags. Only at 11px or 22px, the face's native grid. |
| `text-pixel-large` | 22px / 24px | 400 | The occasional big catalog number. |

## Space and shape

The unit is 4px, and it is also one art pixel at 1×. Spacing, type, layout and character art share one grid.

Padding, margin, gap and offsets use only this scale. In Tailwind the step is the value divided by 4, as usual: `p-4` is 16px and `gap-12` is 48px. Steps that aren't on the scale, such as `p-5` or `gap-10`, don't exist in this theme, and lint fails on them.

Widths and heights can be any whole step of the grid, from `h-1` to `h-96`, and so can their limits: `min-w-6`, `max-h-96`. Wider frames use named measures: `max-w-page`, `max-w-measure` and the rest in `tokens/tokens.json`. A popup that sizes from the control that opened it uses `min-w-anchor` and `max-h-popup`.

Layouts are mobile-first: unprefixed classes are the phone layout, and each prefix applies from its width up. Every page has to work at 320px with no sideways scroll, which is what a 1280px window looks like at 400% zoom (WCAG 1.4.10, Reflow). Four breakpoints and no more; `2xl:` and arbitrary ones like `min-[400px]:` don't exist in this theme.

If something doesn't fit at 320px, change the thing, not the breakpoints: step it down a size below `sm:`, as the home page hero does.

- **No rounded corners.** Radius is 0 everywhere.
- **Borders are always 1px**, in rule.
- **No shadows.** Depth comes from paper-well going in, never from cards lifting out.

A single 4px step cut from the top-right corner of objects you can pick up: instrument cards, note cards, and the one primary action in a view. Nothing else gets it. The notch says "this is a thing," like the corner of an index card.

In CSS, as the `notch` utility in this system:

```css
clip-path: polygon(
  0 0,
  calc(100% - 4px) 0,
  calc(100% - 4px) 4px,
  100% 4px,
  100% 100%,
  0 100%
);
```

### Layout measures & breakpoints

- **Minimum width:** `320px` — The narrowest viewport every page must work at, with no sideways scroll: WCAG 1.4.10 Reflow (a 1280px window at 400% zoom), and iPhones in Display Zoom.
- **`sm:`** `640px` — Large phones in landscape and small tablets. Below it is the phone layout, down to the 320px minimum.
- **`md:`** `768px` — Tablets. The docs gain their sidebar and the home page goes to two columns.
- **`lg:`** `1024px` — Small laptops and tablets in landscape.
- **`xl:`** `1280px` — Desktops. The page frame (max-w-page) stops widening here, so there is no larger breakpoint.
- **`max-w-page`** `1280px` — The page frame: header, docs and home.
- **`max-w-column`** `720px` — A single reading column outside the docs.
- **`max-w-dialog`** `560px` — Dialogs, such as search.
- **`max-w-mark`** `320px` — The largest the wordmark is shown.
- **`max-w-measure`** `68ch` — Interface and docs text.
- **`max-w-lede`** `44ch` — A short standfirst under a hero.
- **`notch`** `4px` — The single pixel-notch cut from the top-right corner of objects you can pick up: instrument and note cards, and filled buttons, of which a view has one. Nothing else gets it.
- **`hairline`** `1px` — Every border and rule. No other border width.
- **`pixel-unit`** `4px` — One art pixel at 1x. Cast art scales only by whole multiples: 4, 8, 12, 16px per art pixel.
- **`measure-notes`** `66ch` — Maximum line length for note prose.
