# Product

## Register

product

## Users

Developers and technical users who keep their work as plain markdown files —
often driving AI/agent ticket workflows, personal task systems, or lightweight
project tracking without a database or SaaS account. They reach for Wayfinder
Board when they want to _see_ a folder of `.md` tickets as a board instead of
scrolling a file tree. As an open-source tool, its audience is the general
public: newcomers should trust it on first open and understand it without a
tutorial. The context is almost always local and low-stakes — a browser tab
open beside an editor, glanced at and refreshed while tickets change on disk.

## Product Purpose

Wayfinder Board turns a local folder of markdown tickets into a live kanban
board, grouped into status columns, with a detail view for each ticket. It is
local-first and private by design: files are read in the browser (File System
Access API, with drag-and-drop / file-picker fallbacks) and nothing is ever
uploaded. It auto-refreshes so the board stays in sync as tickets are edited.
Success is a tool that requires zero setup, reads a folder correctly the first
time, and gets out of the way — the board should feel like a natural, instant
view onto files the user already owns.

## Brand Personality

Clean, calm, and trustworthy — a focused professional tool in the spirit of
Linear or Height. Three words: **precise, quiet, dependable.** Restraint over
character; the interface should read as considered and familiar rather than
themed or decorative. Personality lives in the quality of the details
(spacing, typography, state transitions), not in a metaphor. Voice is plain
and direct: it labels things clearly and never performs.

> Note: this is a deliberate redesign away from the previous nautical
> "wayfinder / fog / lantern" theme (moss + amber on deep dark). That concept
> and its palette are being retired; the product name may stay but the visual
> identity starts fresh. Visual specifics belong in DESIGN.md.

## Anti-references

- **Generic SaaS / Jira**: corporate blue, dense enterprise chrome,
  hero-metric dashboards, busy toolbars.
- **Trello clone**: the default colorful-card kanban look, rainbow labels,
  playful rounded everything.
- **Cliché AI dark mode**: purple gradients, glowing glass cards, neon
  "AI product" glow.
- **Cream / beige editorial**: warm-paper / parchment near-white backgrounds
  (the current AI-default warm-neutral band).

## Design Principles

- **The tool disappears into the task.** Earned familiarity beats novelty;
  standard affordances (columns, cards, a detail view) done impeccably.
- **Privacy is a visible feature.** Local-first, nothing-leaves-the-browser is
  a trust signal, not fine print — surface it plainly.
- **Zero-friction start.** Point at a folder and it works; empty and first-run
  states should teach the interface, not apologize for being empty.
- **Restraint carries the design.** Color, motion, and ornament are spent only
  where they convey state or meaning. Density and calm over decoration.
- **State is legible at a glance.** Status, claim, and type read instantly from
  across the board; the board's job is fast visual scanning.

## Accessibility & Inclusion

Target **WCAG 2.1 AA**: body text ≥ 4.5:1 contrast (large text ≥ 3:1), visible
non-color focus indicators, full keyboard operability for all controls, and a
`prefers-reduced-motion` alternative for every animation. Status and claim
state must never be conveyed by color alone — pair with text, icon, or shape.
