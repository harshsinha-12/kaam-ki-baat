---
name: Kaam Ki Baat
version: 1
spec: design.md (Google Labs, alpha)
updated: 2026-12-04
colors:
  bg: "#050506"
  s1: "#0C0D10"
  s2: "#121419"
  s3: "#191C22"
  chip: "#1D2027"
  ink: "#F6F7F9"
  text: "#C9CCD3"
  mute: "#8D929D"
  dim: "#5D626D"
  team-memory: "#7AB8FF"
  leader-desk: "#FFC84A"
  code-navigator: "#FF8C6B"
  ok: "#5BE49B"
  bad: "#FF6B6B"
typography:
  display: "Bricolage Grotesque, 650, tracking -0.035em"
  ui: "Geist, 15px body"
  mono: "Geist Mono (evidence: SHAs, lines, passages, sources)"
  devanagari: "Mukta 500/600"
  scale: { micro: 9px, 2xs: 11px, xs: 12px, sm: 13px, md: 14px, base: 15px, lg: 16px, xl: 18px, 2xl: 22px, 3xl: 30px, 4xl: 40px }
radii: { tiny: 4px, control: 10px, card: 14px, surface: 20px, pill: 999px }
motion:
  out: "cubic-bezier(.16, 1, .3, 1)"
---

# Kaam Ki Baat DESIGN.md

Type and radius tokens live in `app/tokens.css` (global); colours live at the top of `app/landing/landing.module.css` (`.page`). Read this file before any UI work.

## Overview

**Who:** an engineering team of three to eight people, an hour after a meeting, when someone asks "freeze kab hai?" and nobody is sure.

**The verb:** Kaam Ki Baat answers by voice, from the approved meeting passage and the exact line of code, and asks the lead when it is not sure.

**The proof:** an answer with its source attached, and a refusal where a chatbot would guess.

**The ask:** **Open workspace**. One primary button per view.

One world: true black, near-white type, colour only for which agent is speaking. `/evals` uses the same palette (it used to have its own green one). Judges' material (evaluations, architecture) lives on `/evals` and in the README, linked from the landing page.

## Colors

| Token | Meaning | Never |
|---|---|---|
| `bg`, `s1`–`s3`, `chip` | page and three elevations | gradients that say nothing |
| `ink`, `text`, `mute`, `dim` | headline, body, secondary, quiet | content people need, set in `dim` |
| `team-memory` (blue) | Team Memory is speaking | decoration |
| `leader-desk` (amber) | the lead, an approved decision | warnings |
| `code-navigator` (coral) | Code Navigator, a code location | errors |
| `ok`, `bad` | verified pass, verified failure | anything not verified |
| `ivory` | the one warm accent in the Stories sections | anywhere else |
| `pure`, `black` | hairlines and highlights; shadows | text or fills |

## Typography

- Headlines are Bricolage Grotesque at 650 with tight tracking, at most 17 characters wide, balanced. Hinglish headlines are welcome ("Meeting mein bola. Repo mein bana?").
- Body is Geist at 15 px. Mono is for evidence only: SHAs, line numbers, passages, sources.
- Every size comes from the `--fs-*` scale. `--fs-micro` is only for text inside drawn illustrations.

## Layout

- The first screen shows the headline, one action and the console demo. The three agents are named once (in the demo), not three times.
- Sections prove the verb in order: a question travels, why meetings fail, how it hears, which agent answers, the lead's desk, guards. Measurements go on `/evals`.

## Elevation & Depth

- Elevation is surface colour (`s1` → `s3`) plus a 1 px `line`; no drop shadows on dark.
- An approved answer gets a thin amber inner ring (`leader-desk` at about 45%).

## Shapes

Surface 20 > card 14 > control 10 > tiny 4; pills for chips and tags; circles for avatars and agent glyphs.

## Components

- **Console:** tabs for the three agents, arrow keys switch, words reveal at 85 ms each. Unrevealed words are invisible, never dim grey.
- **Agent glyph:** the only mascot. Colour matches its agent token.
- **Guards table:** "You ask / A typical chatbot / Kaam Ki Baat". This is the product's best proof; keep it on the landing page.

## Do's and Don'ts

- Do show one moment from the product (three teammates, three versions, one sourced answer) rather than borrowed statistics with a different chart per number.
- Do label demo conversations as fictional.
- Don't animate entrances for more than 600 ms; hover and click responses stay at 280 ms or less.
- Don't add a colour without a meaning in the table above.
- Don't put two buttons side by side. Each view has one button; a second action is a quiet text link.
  <!-- 2026-12-04: the hero had "Open workspace" and "See a question travel" as equal buttons; the field's banned lists name "a hero with two buttons" as an AI tell. -->
- Don't set labels in small uppercase or letter-spaced type. Labels use the body face in sentence case, a step smaller. The one exception is a rubber stamp. (Checked by `scripts/taste-lint.mjs`, rule `tracked-caps`.)
- Don't redeclare the page's colours inside a section. Sections inherit `--ink`, `--text`, `--mute`, `--dim`, `--line` and `--ivory` from `.page` and may add only surfaces of their own.
  <!-- 2026-12-04: the story sections carried a second copy of the palette, each value a shade off the page's (#f4f4f2 vs #f6f7f9). -->
- Do give every font shorthand the full stack (`var(--sans)`, `var(--mono)`), never a bare `var(--font-sans, …)`: when the web font fails, the bare form falls back to the browser's serif.
- People judge a page in about 50 ms from its complexity and how familiar it looks; keep the first screen simple and let the demo carry the surprise.
- People remember the peak and the end: the peak is the approved answer arriving with its source; the end is "Stop guessing what the team meant."

Check every UI change with `python3 scripts/css-audit.py 'app/**/*.css'` and screenshots at 1440 and 390 px. Budgets for the landing and evals stylesheets: font sizes ≤ 15 (today 14, counting display clamps), radii ≤ 10 (today 10), colour literals outside token definitions ≤ 40 (today 47, down from 132). Workspace and component stylesheets still use raw values and move onto the tokens next.
