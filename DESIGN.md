---
name: Wayfinder Board
description: A local-first kanban viewer for markdown tickets — precise, quiet, dependable.
colors:
  ink: "oklch(0.97 0.002 265)"
  ink-muted: "oklch(0.73 0.008 265)"
  ink-faint: "oklch(0.55 0.010 265)"
  bg: "oklch(0.18 0.006 265)"
  surface: "oklch(0.22 0.006 265)"
  elevated: "oklch(0.26 0.007 265)"
  overlay: "oklch(0.30 0.008 265)"
  border: "oklch(0.33 0.009 265)"
  border-strong: "oklch(0.41 0.010 265)"
  accent: "oklch(0.97 0.002 265)"
  accent-foreground: "oklch(0.22 0.006 265)"
  danger: "oklch(0.62 0.19 20)"
  warning: "oklch(0.77 0.11 70)"
  success: "oklch(0.75 0.13 160)"
  info: "oklch(0.68 0.10 240)"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
  meta:
    fontFamily: 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace'
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "oklch(0.90 0.003 265)"
    textColor: "{colors.accent-foreground}"
  button-secondary:
    backgroundColor: "{colors.overlay}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    typography: "{typography.label}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
    typography: "{typography.label}"
  ticket-card:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
  ticket-card-claimed:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
  status-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
    typography: "{typography.meta}"
  type-chip:
    backgroundColor: "{colors.overlay}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
    typography: "{typography.meta}"
---

# Design System: Wayfinder Board

## 1. Overview

**Creative North Star: "The Quiet Instrument"**

Wayfinder Board is an instrument, not a destination. It sits in a browser tab
beside an editor and does one thing with total composure: turn a folder of
markdown files into a board you can read at a glance. The design earns trust the
way a good pro tool does — through precision and restraint, never through
decoration. Nothing performs. Every pixel is either carrying information or
getting out of the way. This is the register of Linear and Height: cool, calm,
confident, and boring in the best sense.

The system is **dark-first** on a family of cool neutrals (a whisper of blue at
hue 265, chroma kept below 0.01 so it reads as considered graphite, never as
"blue theme"). A faithful light mirror ships alongside. There is exactly **one
accent, and it is ink** — near-white on dark, near-black on light. Primary
actions and the current selection carry weight through contrast, not hue, which
frees actual color to mean exactly one thing: **state**. Red is trouble, amber
is a staked claim, green is done, blue is in-flight. Because color is rationed,
it reads instantly.

This system explicitly rejects: the corporate-blue, dense-chrome busy-ness of
**generic SaaS / Jira**; the rainbow-card playfulness of a **Trello clone**; the
purple-gradient, glowing-glass sheen of **cliché AI dark mode**; and the
warm-paper **cream / beige editorial** band that has become the AI default.
Wayfinder is cool, sharp, and monochrome-until-it-matters.

**Key Characteristics:**

- Dark-first cool-neutral surfaces; depth from tone, not shadow.
- One ink accent; hue reserved entirely for status.
- Inter for everything, mono for IDs, counts, and status labels.
- Fixed rem type scale (~1.2 ratio) — a tool, not a poster.
- Responsive motion: fast feedback, subtle entrances, zero choreography.

## 2. Colors

A cool-neutral graphite ramp carries the entire surface; a rationed semantic set
carries state. Nothing else is colored.

### Primary

- **Ink Accent** (`oklch(0.97 0.002 265)` on dark / `oklch(0.22 0.006 265)` on
  light): The single accent. It is the primary button fill, the selected-item
  marker, and the focus ring. It has no hue — its power is maximum contrast
  against the surface. On dark it is near-white; on light it is near-black. Its
  foreground pair (`accent-foreground`) is the opposite end of the ramp.

### Neutral

- **Ink** (`oklch(0.97 0.002 265)`): Primary text, headings, ticket titles.
- **Ink Muted** (`oklch(0.73 0.008 265)`): Secondary text, metadata, inactive
  labels, placeholders. AA-verified ≥ 4.5:1 on every surface up to `overlay`.
- **Ink Faint** (`oklch(0.55 0.010 265)`): Disabled text and decorative dividers
  only. **Never** used for content a user must read — it does not clear 4.5:1.
- **Background** (`oklch(0.18 0.006 265)`): The deepest layer; the app canvas.
- **Surface** (`oklch(0.22 0.006 265)`): Board columns, header, toolbars.
- **Elevated** (`oklch(0.26 0.007 265)`): Ticket cards, popovers, dialog body.
- **Overlay** (`oklch(0.30 0.008 265)`): Hover fills, secondary buttons, inputs.
- **Border** (`oklch(0.33 0.009 265)`): Hairline dividers and card outlines.
- **Border Strong** (`oklch(0.41 0.010 265)`): Emphasized separation, drop-zone
  active edge.

### Semantic (state only — never decoration)

- **Danger** (`oklch(0.62 0.19 20)`): Blocked status, destructive actions, errors.
- **Warning / Claimed** (`oklch(0.77 0.11 70)`): The single amber signal. Marks a
  ticket someone has staked a claim on. The only warm color in the system, and
  it means exactly one thing.
- **Success** (`oklch(0.75 0.13 160)`): Done / closed status, confirmations.
- **Info** (`oklch(0.68 0.10 240)`): In-progress / active / in-flight status. A
  _state_ blue, deliberately distinct from any brand or SaaS blue.

### Light Mirror

The light theme is a faithful inversion, not a separate design. `bg`
`oklch(0.99 0.002 265)` (a cool near-white — **not** cream), `surface`
`oklch(0.97 0.003 265)`, `elevated` `oklch(1 0 0)` (cards go pure white to lift
off the cool-gray canvas), `ink` `oklch(0.22 0.006 265)`, `ink-muted`
`oklch(0.50 0.010 265)`. Semantic hues darken ~0.12 L to hold ≥ 4.5:1 on white.

### Named Rules

**The One-Hue Rule.** Color equals state. If an element is not communicating
danger, a claim, done, or in-flight, it is drawn from the neutral graphite ramp.
A colored element that isn't a status is a bug.

**The Ink-Accent Rule.** Emphasis is contrast, not color. The primary action is
the lightest thing on a dark screen (or the darkest on a light one). Never
introduce a second accent hue to "add interest."

## 3. Typography

**UI Font:** Inter (with `system-ui, sans-serif` fallback)
**Mono Font:** `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace`

**Character:** One neutral, highly legible grotesque carries every label,
heading, and line of body. Mono is not decorative — it is reserved for values
that are literally code-adjacent (ticket IDs, counts, status keys), where tabular
rhythm and an unmistakable "this is data" signal help scanning. The pairing is a
contrast of _role_, not of style.

### Hierarchy

- **Display** (Inter 600, 1.5rem / 1.2, -0.01em): The page title ("Wayfinder
  Board"). This is a tool header, not a hero — it stays modest by design.
- **Headline** (Inter 600, 1.25rem / 1.3): Ticket dialog titles.
- **Title** (Inter 600, 0.9375rem / 1.4): Column headers and emphasized ticket
  titles on cards.
- **Body** (Inter 400, 0.875rem / 1.5): The default. Ticket titles, UI text,
  descriptions. Rendered markdown prose caps at **65–75ch**.
- **Label** (Inter 500, 0.8125rem / 1.4): Buttons and form-adjacent labels.
- **Meta** (Mono 500, 0.75rem / 1.4, 0.01em): Ticket IDs, column counts, status
  labels, the privacy note, keyboard hints.

### Named Rules

**The Fixed-Scale Rule.** Type sizes are fixed rem, never `clamp()`. This is a
tool viewed at consistent DPI; a headline that shrinks inside a column is worse,
not "responsive." Density adapts through layout, not shrinking type.

**The Mono-Means-Data Rule.** Mono is for machine values only (IDs, counts,
status keys). Never set prose, buttons, or headings in mono for "developer
flavor" — that is costume, and it is forbidden.

## 4. Elevation

The system is **flat by default and depth comes from tone.** Rising layers get
lighter (`bg` → `surface` → `elevated` → `overlay`), so hierarchy reads without a
single shadow at rest. Shadows are spent only where an element genuinely floats
_above_ the plane: overlays and the grabbed state.

### Shadow Vocabulary

- **Overlay** (`box-shadow: 0 12px 32px -8px oklch(0 0 0 / 0.5), 0 0 0 1px oklch(0 0 0 / 0.3)`):
  The ticket dialog and popovers only.
- **Lift** (`box-shadow: 0 4px 16px -6px oklch(0 0 0 / 0.4)`): A card while being
  hovered or dragged, to signal it has left the column plane.

### Named Rules

**The Flat-At-Rest Rule.** Surfaces are flat until something changes. A shadow at
rest is a 2014 app. Depth is tonal; shadow is a _response to state_ (hover, drag,
overlay), never ambient decoration.

## 5. Components

### Buttons

- **Shape:** Gently squared (6px radius, `{rounded.md}`). Compact: 8px vertical
  padding, 32px min height. Never pill-shaped.
- **Primary:** Ink-accent fill (`{colors.accent}`) with opposite-end text
  (`{colors.accent-foreground}`), Label type. This is the highest-contrast
  element on screen — used for the one primary action ("Open tickets folder").
- **Secondary:** `overlay` fill, ink text, 1px `border`. For "Refresh" and other
  neutral actions.
- **Ghost:** Transparent, `ink-muted` text; hover raises to `overlay` fill and
  `ink` text. Icon-only controls and low-emphasis actions.
- **Hover / Focus:** Background shifts one tonal step in 150ms ease-out. Focus is
  a 2px ink-accent ring at 2px offset (`:focus-visible` only) — always visible,
  never color-only.

### Chips

- **Status chip:** A monospace status key preceded by a **status dot** in the
  matching semantic hue. Transparent background, `ink-muted` text — the dot
  carries the color, the text stays neutral. This keeps a board of ten columns
  from turning into a rainbow.
- **Type chip:** Metadata, not status, so it is **monochrome**: `overlay` fill,
  `ink-muted` mono text, 4px radius. Marks `bug` / `feature` / `spike`, etc.
- **State:** Chips are display-only here (no selected/filter state yet). Keep
  them rectangular (4px), never pill — pills read as Trello labels.

### Cards / Containers (Ticket Card — signature component)

- **Corner Style:** 8px (`{rounded.lg}`).
- **Background:** `elevated`, sitting on a `surface` column. Tonal separation, no
  shadow at rest.
- **Border:** 1px `border`.
- **Shadow Strategy:** None at rest. On hover, `Lift` shadow + border brightens
  to `border-strong`, in 150ms — the card signals it can be opened.
- **Internal Padding:** 12px (`{spacing.md}`).
- **Anatomy:** Mono ID (top, `ink-muted`) → ticket title (Body, `ink`) → chip row
  (type chip + status dot). Compact and scannable.

### Claimed Card (signature state)

A staked claim is important, so it earns the system's one warm hue — **quietly.**
A claimed card gets a **full 1px `warning` border** (not a side-stripe) and a
small amber **"claimed" chip** naming the owner (dot + name in mono). That is the
entire treatment. **No pulsing glow, no lantern animation, no left-edge stripe** —
those were decorative, and decoration that doesn't convey state is banned here.

### Board Column

- **Style:** `surface` panel, 8px radius, 1px `border`, fixed width (~300px),
  independent vertical scroll.
- **Header:** Sticky. Title (Title type) + a mono count in a subtle `overlay`
  pill. A 2px status-hued top accent line is the _only_ per-column color, and
  only when the column maps to a semantic state (blocked → danger, done →
  success, in-progress → info); neutral columns get no color.
- **Empty column:** A single muted line ("No tickets"), never a big empty card.

### Dialog (Ticket Detail)

- Native-modal semantics (Base UI Dialog), `elevated` surface, 12px radius
  (`{rounded.xl}`), `Overlay` shadow, backdrop at `oklch(0 0 0 / 0.6)`.
- Headline title, mono ID + status + claim chips beneath, then rendered markdown
  body (prose capped at 65–75ch, comfortable 1.6 line-height).
- Opens with a 200ms fade + 8px rise; closes faster (120ms). Respects
  `prefers-reduced-motion` (instant crossfade).

### Empty State / Drop Zone (first-run, teaches the tool)

- A generous dashed-`border` region on `surface`, centered, with a plain
  instruction ("Drop a tickets folder here, or **Open tickets folder**") and a
  mono privacy line: _"Reads local .md files — nothing leaves your browser."_
- Drag-over: border → `border-strong`, fill → faint `info` tint, in 150ms. The
  privacy note is a feature, surfaced plainly — not fine print.

## 6. Do's and Don'ts

### Do:

- **Do** keep color equal to state (The One-Hue Rule): neutral graphite for
  everything, semantic hue only for danger / claimed / done / in-flight.
- **Do** signal emphasis with the ink accent's contrast, not a color.
- **Do** convey depth tonally; add a shadow only on hover, drag, or overlay.
- **Do** pair every status/claim color with text or a dot — **never color alone**
  (WCAG AA; color-blind users must read state without hue).
- **Do** give every interactive control a visible `:focus-visible` ink ring, and
  a `prefers-reduced-motion` alternative for every transition.
- **Do** set IDs, counts, and status keys in mono; everything else in Inter.
- **Do** keep the page title modest (1.5rem) — this is a tool header, not a hero.

### Don't:

- **Don't** evoke **generic SaaS / Jira**: no corporate blue, no dense enterprise
  chrome, no hero-metric dashboard tiles.
- **Don't** evoke a **Trello clone**: no rainbow labels, no pill chips, no
  playful all-rounded cards.
- **Don't** evoke **cliché AI dark mode**: no purple gradients, no glowing glass,
  no neon accents. Glassmorphism is forbidden.
- **Don't** use a **cream / beige** or any warm-paper background. The neutrals are
  cool (hue 265), and near-white on light means _cool_ near-white, not parchment.
- **Don't** put a `border-left` / `border-right` stripe > 1px on any card
  (including the claimed card). Use a full 1px border instead.
- **Don't** use gradient text (`background-clip: text`) anywhere.
- **Don't** add pulsing/looping ambient animation. Motion responds to state; it
  never idles.
- **Don't** set prose, buttons, or headings in mono for "developer flavor."
- **Don't** use `clamp()` for UI type, or `ink-faint` for anything a user reads.
