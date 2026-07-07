# Wayfinder Board

A local-first kanban viewer for **markdown tickets**, built with
[TanStack Start](https://tanstack.com/start), Tailwind CSS v4, and
[shadcn/ui](https://ui.shadcn.com) (Base UI).

Point it at a folder of `.md` files and it renders them as a board, grouped
into status columns, so you can see all your tickets and track their progress
visually. Nothing is uploaded — every file is read locally in your browser.

## Getting started

```bash
bun install
bun dev          # http://localhost:3000
```

Then either:

- Click **Open tickets folder** and pick the directory holding your `.md`
  tickets, or
- Drag & drop the folder onto the page.

In Chromium-based browsers the app uses the File System Access API, so the
**↻ Refresh** button re-reads the folder and it also **auto-refreshes every
5s** to stay in sync as you edit tickets. Other browsers fall back to a
one-shot folder picker / drag-and-drop.

### Scripts

| Command             | Description                       |
| ------------------- | --------------------------------- |
| `bun dev`           | Start the dev server on port 3000 |
| `bun run build`     | Production build (client + SSR)   |
| `bun run preview`   | Serve the production build        |
| `bun run check`     | Biome lint + format check         |
| `bunx tsc --noEmit` | Type-check                        |

## Ticket format

Each ticket is a markdown file. Status, title, tags, and more come from
optional YAML-style frontmatter:

```markdown
---
id: TICKET-042
title: Chart a route through the fog
status: in-progress
tags: [navigation, spike]
---

# Chart a route through the fog

The body is rendered as markdown in the ticket detail view.
```

All fields are optional:

- **title** — falls back to the first `# heading`, then the filename.
- **status** — falls back to `state` / `stage`, then the parent folder name
  (if it matches a known status), then `unsorted`.
- **tags** — falls back to `labels`.
- **id** — falls back to the filename.

### Claimed tickets

A ticket someone has staked a claim on gets a lantern-lit, amber-glowing card
(and a matching badge in the detail view). A ticket counts as **claimed** when
its frontmatter has either:

- `claimed: true` (or a name, e.g. `claimed: Ada` — the name is shown), or
- any assignee-style field: `claimed_by`, `assignee`, `assigned_to`, or `owner`.

Values like `false`, `no`, `none`, or `unclaimed` are treated as unclaimed.

### Ticket type

A `type:` field (aliases: `kind`, `category`) renders as a moss-green chip on
the card and in the detail view — handy for marking a ticket as a `bug`,
`feature`, `spike`, etc.

### Status columns

Columns are ordered along a rough backlog → done flow. Recognized statuses
include `backlog`, `todo`, `fog`, `investigating`, `in-progress`, `blocked`,
`review`, `done`, `closed`, and several aliases. Any unrecognized status still
appears as its own column at the end.

You can organize tickets either by a `status:` field in frontmatter or simply
by placing each `.md` file in a folder named after its status.

## Project layout

```
src/
├── routes/               # TanStack Start file-based routes
│   ├── __root.tsx        # document shell (dark theme)
│   └── index.tsx         # the board page
├── components/
│   ├── wayfinder-board.tsx   # header, drop handling, board grid
│   ├── board-column.tsx      # a status column (with fog overlay)
│   ├── ticket-card.tsx       # a ticket card (claimed glow, chips)
│   ├── ticket-dialog.tsx     # ticket detail modal
│   ├── ticket-badges.tsx     # type + claim chips
│   └── ui/                   # shadcn/ui (Base UI) primitives
├── hooks/
│   └── use-ticket-folder.ts  # folder handle, refresh, auto-refresh
├── lib/
│   ├── tickets.ts        # frontmatter parsing, ticket derivation, grouping
│   ├── loader.ts         # FSA / file-input / drag-drop readers
│   ├── markdown.ts       # tiny escape-first markdown renderer
│   └── utils.ts          # cn()
└── styles.css            # Tailwind v4 + Wayfinder theme tokens
```

## Why

A quick, no-database, no-server way to look at markdown-based tickets as a
board — now with a real component model, type safety, and a proper build.
