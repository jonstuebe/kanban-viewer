# Wayfinder Board

A tiny, zero-dependency, single-file kanban viewer for **local markdown tickets**.

Point it at a folder of `.md` files and it renders them as a board, grouped
into status columns, so you can see all your tickets and track their progress
visually. Nothing is uploaded — every file is read locally in your browser.

## Usage

Open `index.html` in a modern browser, then either:

- Click **Open tickets folder** and pick the directory holding your `.md` tickets, or
- Drag & drop the folder onto the page.

In Chromium-based browsers the **↻ Refresh** button re-reads the folder so the
board stays in sync as you edit tickets.

## Ticket format

Each ticket is a markdown file. Status, title, and tags come from optional
YAML-style frontmatter:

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

```markdown
---
id: TICKET-042
title: Chart a route through the fog
status: in-progress
assignee: Ada
---
```

Values like `false`, `no`, `none`, or `unclaimed` are treated as unclaimed.

### Ticket type

A `type:` field (aliases: `kind`, `category`) renders as a moss-green chip on
the card and in the detail view — handy for marking a ticket as a `bug`,
`feature`, `spike`, etc.

```markdown
---
id: TICKET-042
title: Chart a route through the fog
type: spike
---
```

### Status columns

Columns are ordered along a rough backlog → done flow. Recognized statuses
include `backlog`, `todo`, `fog`, `investigating`, `in-progress`, `blocked`,
`review`, `done`, `closed`, and several aliases. Any unrecognized status still
appears as its own column at the end.

You can organize tickets either by a `status:` field in frontmatter or simply
by placing each `.md` file in a folder named after its status.

## Why

A quick, no-setup way to look at markdown-based tickets as a board — no
database, no server, no build step. Just one HTML file.
