---
name: blade-design-review
description: Review, critique, audit, polish, or harden UI built with the Blade Instruments design system. Use when reviewing a page or component before shipping, checking UI copy and voice, tightening composition and restraint, hardening states and accessibility, or verifying 320px reflow and light/dark parity.
---

Review and finish interfaces built on the Blade Instruments design system.

Read [`references/system.md`](references/system.md) before running any pass. It is generated from `tokens/tokens.json` and the foundations docs; every design-system rule below defers to it.

## Scope

`eslint.blade-instruments.js` already enforces token grammar (spacing scale, raw colors, radius, shadows, arbitrary values, inline styles). Do not duplicate lint checks. Spend attention on what lint cannot see: composition, restraint, UI copy, edge states, accessibility, 320px reflow, and theme parity.

## Modes

Pick the mode that matches the request:

- **Review** (default when asked to review, critique, or audit): inspect code and the live page, then return prioritized findings (`P0`–`P3`). Edit nothing.
- **Finish** (when asked to polish, harden, clarify, adapt, or fix): run the same passes, apply fixes directly, and verify before finishing.

## Step 1: Inspect

1. Read the target route, component, and copy files.
2. When a dev server is running (or quick to start), open the live page and inspect it at both desktop width and `320px`, in light and dark themes. Never guess about overflow, contrast, or spacing that you can look at directly.

**Done when:** you have read the relevant source and, when a running app is available, visually checked desktop and `320px`.

## Step 2: Run all five passes

Check every pass in order. Every pass must be accounted for—do not skip a pass because an earlier one looked clean.

### 1. Composition & restraint
- **Useful first:** every element, border, label, and control earns its space. Cut redundant wrappers, nested `paper-well` panels, and decorative chrome.
- **Focal point:** clear visual hierarchy using size and space (only weights 400 and 500).
- **Notch discipline:** `notch` appears only on objects you can pick up (instrument/note cards) and at most **one** filled primary button per view.
- **Signal discipline:** `vermilion` appears on at most one loud action per view, plus the maker's pixel and real errors.
- **Depth discipline:** `paper-well` is for recessed surfaces (code blocks, command lines, inset panels), never raised cards.
- **Type discipline:** `text-hero` / `text-hero-large` only on the home hero; `text-display` at most once per page; catalog numbers (`BI-NN`, `N-NNN`) precede the name in `text-pixel-label`.
- **Play restraint:** Teenage Engineering discipline with small, deliberate Playdate-style pixel charm. If something feels louder than that, dial it back.

### 2. UI copy & voice
Check every heading, button, tab, label, helper line, tooltip, empty state, error message, and lede against the Voice section of `references/system.md`:
- **Plain & precise:** short words, concrete specifics instead of adjectives ("Parses 2 GB in 4 s", not "blazingly fast").
- **Honest:** empty states and errors say plainly what happened and what to do next, including limits.
- **Mechanics:** sentence case on headings and controls (uppercase `Departure Mono` only for short tags like `NEW`, `KNOWN LIMITS`); numerals for numbers; ISO dates (`YYYY-MM-DD`); no exclamation marks; no emoji; none of the banned hype words (`seamless`, `effortless`, `powerful`, `robust`, `simply`, `just`, `easy`, `revolutionary`, etc.).

### 3. States & accessibility
- **Edge states:** loading, empty, error, and disabled states exist and remain legible; long strings, unwrapped tokens, and dynamic counts truncate or wrap cleanly without breaking layout.
- **Interaction:** full keyboard navigation, visible focus, accessible labels on icon-only controls, sensible tab order.
- **System contrast traps:**
  - `celadon` and `rose` are fills and marks only in light mode—never body text on `paper`.
  - `rule` is decorative only—never the sole boundary marking an interactive control's edge.
  - `faint` is for disabled text only, beside `graphite` neighbours.
  - Links are `indigo` with a 1px underline so they never depend on color alone.
  - Data scales (`celadon` → `straw` → `vermilion`) carry text labels too, never color alone.

### 4. Reflow & responsive
- **320px floor:** zero horizontal scroll at `320px` (WCAG 1.4.10 Reflow). Step down oversized elements below `sm:` (as the hero steps down to `text-display`).
- **Reading measures:** note prose (`text-prose`) stays within `66ch`; interface/docs text within `max-w-measure` (`68ch`); ledes within `max-w-lede` (`44ch`).
- **Containment:** tables, code blocks, and long commands scroll within their own container rather than widening the page.

### 5. Theme & optical polish
- **Light and dark parity:** both themes hold contrast, borders stay legible, `backdrop` dims modals cleanly, and `pixel-outline` darkens silhouettes in dark mode.
- **Faces & grid:** `JetBrains Mono` (`text-code` / `font-mono`) for aligned numbers in tables and specs; `Departure Mono` strictly at `11px` (`text-pixel-label`) or `22px` (`text-pixel-large`); spacing and alignment sit cleanly on the 4px grid.

## Step 3: Report or verify

- **In Review mode:** group findings by severity (`P0` broken / inaccessible / horizontal overflow at 320px, `P1` design-system or voice violation / missing edge state, `P2` hierarchy / clutter / polish, `P3` minor tweak). Each finding names the file and line (or element), the pass it failed, and the exact fix. If a pass has no issues, say so in one line—no filler praise.
- **In Finish mode:** apply the fixes, run the project's lint and typecheck commands (e.g. `pnpm lint`, `pnpm typecheck`), and re-read the live page if a dev server is open. Summarize what changed by pass and note anything intentionally left unfixed.
