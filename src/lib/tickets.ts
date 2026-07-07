/**
 * Wayfinder ticket model.
 *
 * A ticket is a single markdown file with optional YAML-ish frontmatter.
 * These helpers derive a normalized ticket from a file's raw text + path,
 * and group/order tickets into board columns. Ported faithfully from the
 * original single-file viewer, now typed and testable.
 */

export type FrontmatterValue = string | string[];
export type Frontmatter = Record<string, FrontmatterValue>;

export type StatusSource = "frontmatter" | "folder" | "none";

export interface Ticket {
	id: string;
	title: string;
	/** normalized: trimmed + lowercased */
	status: string;
	/** the status string as written, for display */
	statusRaw: string;
	statusSource: StatusSource;
	tags: string[];
	type: string | null;
	claimed: boolean;
	claimant: string | null;
	path: string;
	body: string;
	fm: Frontmatter;
}

export interface Column {
	status: string;
	/** display label (first ticket's raw status) */
	label: string;
	tickets: Ticket[];
}

/** Rough backlog → done flow. Unknown statuses sort to the end. */
export const KNOWN_ORDER = [
	"backlog",
	"idea",
	"ideas",
	"open",
	"todo",
	"to-do",
	"unsorted",
	"fog",
	"foggy",
	"fog-of-war",
	"investigating",
	"investigation",
	"research",
	"researching",
	"prototyping",
	"prototype",
	"grilling",
	"in-progress",
	"in progress",
	"doing",
	"active",
	"blocked",
	"waiting",
	"review",
	"in-review",
	"resolved",
	"answered",
	"done",
	"closed",
	"archived",
] as const;

export function normStatus(s: string | null | undefined): string {
	return (s ?? "unsorted").toString().trim().toLowerCase();
}

export function orderIndex(status: string): number {
	const i = (KNOWN_ORDER as readonly string[]).indexOf(status);
	return i === -1 ? 999 : i;
}

/**
 * Semantic tone for a status. Color is rationed to state (see DESIGN.md):
 * blocked → danger, anything in-flight → info, terminal → success. Everything
 * else (backlog, todo, unsorted, unknown) is neutral and carries no hue.
 */
export type StatusTone = "danger" | "info" | "success" | "neutral";

const TONE_MAP: Record<string, StatusTone> = {
	blocked: "danger",
	waiting: "danger",
	fog: "info",
	foggy: "info",
	"fog-of-war": "info",
	investigating: "info",
	investigation: "info",
	research: "info",
	researching: "info",
	prototyping: "info",
	prototype: "info",
	grilling: "info",
	"in-progress": "info",
	"in progress": "info",
	doing: "info",
	active: "info",
	review: "info",
	"in-review": "info",
	resolved: "success",
	answered: "success",
	done: "success",
	closed: "success",
	archived: "success",
};

export function statusTone(status: string): StatusTone {
	return TONE_MAP[status] ?? "neutral";
}

function stripQuotes(s: string): string {
	return s.replace(/^["']|["']$/g, "");
}

// --- tiny frontmatter parser ------------------------------------------------
export function parseFrontmatter(raw: string): {
	fm: Frontmatter;
	body: string;
} {
	const fm: Frontmatter = {};
	let body = raw;
	if (raw.startsWith("---")) {
		const end = raw.indexOf("\n---", 3);
		if (end !== -1) {
			const block = raw.slice(3, end).trim();
			body = raw.slice(end + 4).replace(/^\n/, "");
			let currentKey: string | null = null;
			for (const line of block.split("\n")) {
				const listItem = line.match(/^\s*-\s*(.+)$/);
				if (listItem && currentKey) {
					const existing = fm[currentKey];
					const arr = Array.isArray(existing) ? existing : [];
					arr.push(stripQuotes(listItem[1].trim()));
					fm[currentKey] = arr;
					continue;
				}
				const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
				if (kv) {
					currentKey = kv[1].trim();
					const val = kv[2].trim();
					if (val === "") {
						fm[currentKey] = [];
					} else if (/^\[.*\]$/.test(val)) {
						fm[currentKey] = val
							.slice(1, -1)
							.split(",")
							.map((s) => stripQuotes(s.trim()))
							.filter(Boolean);
					} else {
						fm[currentKey] = stripQuotes(val);
					}
				}
			}
		}
	}
	return { fm, body };
}

const NEGATIVE = ["", "false", "no", "0", "none", "unclaimed", "null"];
const BOOLEANISH = ["true", "yes", "1", "claimed"];

/**
 * A ticket is "claimed" when someone has staked ownership of it, via a
 * `claimed:` flag or any assignee-style field.
 */
export function deriveClaim(fm: Frontmatter): {
	claimed: boolean;
	claimant: string | null;
} {
	let claimed = false;
	let claimant: string | null = null;

	const flag = fm.claimed;
	if (flag !== undefined && flag !== null) {
		const v = Array.isArray(flag) ? flag.join(", ") : flag.toString().trim();
		if (!NEGATIVE.includes(v.toLowerCase())) {
			claimed = true;
			if (!BOOLEANISH.includes(v.toLowerCase())) claimant = v;
		}
	}

	const owner = fm.claimed_by ?? fm.claimedBy ?? fm.assignee ?? fm.assigned_to ?? fm.owner;
	if (owner) {
		const v = Array.isArray(owner) ? owner.join(", ") : owner.toString().trim();
		if (v && !NEGATIVE.includes(v.toLowerCase())) {
			claimed = true;
			claimant = claimant ?? v;
		}
	}

	return { claimed, claimant };
}

export function deriveTicket(path: string, raw: string): Ticket {
	const filename = (path.split("/").pop() ?? path).replace(/\.md$/i, "");
	const parts = path.split("/");
	const parentFolder = parts.length > 1 ? parts[parts.length - 2] : null;

	const { fm, body } = parseFrontmatter(raw);

	let title = typeof fm.title === "string" ? fm.title : undefined;
	if (!title) {
		const h1 = body.match(/^#\s+(.+)$/m);
		title = h1 ? h1[1].trim() : filename.replace(/[-_]/g, " ");
	}

	const fmStatus = firstString(fm.status ?? fm.state ?? fm.stage);
	let status = fmStatus;
	let statusSource: StatusSource = status ? "frontmatter" : "none";
	if (
		!status &&
		parentFolder &&
		(KNOWN_ORDER as readonly string[]).includes(normStatus(parentFolder))
	) {
		status = parentFolder;
		statusSource = "folder";
	}
	if (!status) {
		status = "unsorted";
		statusSource = "none";
	}

	let tags = fm.tags ?? fm.labels ?? [];
	if (!Array.isArray(tags)) tags = [tags];

	const { claimed, claimant } = deriveClaim(fm);

	let type = firstString(fm.type ?? fm.kind ?? fm.category) ?? null;
	if (type != null) type = type.trim() || null;

	return {
		id: firstString(fm.id) ?? filename,
		title,
		status: normStatus(status),
		statusRaw: status,
		statusSource,
		tags,
		type,
		claimed,
		claimant,
		path,
		body: body.trim(),
		fm,
	};
}

function firstString(v: FrontmatterValue | undefined): string | undefined {
	if (v == null) return undefined;
	if (Array.isArray(v)) return v[0];
	return v;
}

/** Group tickets into status columns, ordered along the backlog → done flow. */
export function groupIntoColumns(tickets: Ticket[]): Column[] {
	const groups = new Map<string, Ticket[]>();
	for (const t of tickets) {
		const list = groups.get(t.status) ?? [];
		list.push(t);
		groups.set(t.status, list);
	}

	const collator = new Intl.Collator(undefined, {
		numeric: true,
		sensitivity: "base",
	});
	for (const list of groups.values()) {
		list.sort((a, b) => collator.compare(a.id, b.id));
	}

	return [...groups.entries()]
		.sort(([a], [b]) => orderIndex(a) - orderIndex(b))
		.map(([status, list]) => ({
			status,
			label: list[0].statusRaw,
			tickets: list,
		}));
}
