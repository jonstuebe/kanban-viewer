import { TicketCard } from "@/components/ticket-card";
import { type Column, type StatusTone, statusTone, type Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

const TONE_BAR: Record<Exclude<StatusTone, "neutral">, string> = {
	danger: "bg-danger",
	info: "bg-info",
	success: "bg-success",
};

export function BoardColumn({
	column,
	index,
	onSelect,
}: {
	column: Column;
	index: number;
	onSelect: (ticket: Ticket) => void;
}) {
	const count = column.tickets.length;
	const tone = statusTone(column.status);

	return (
		<section
			style={{ "--wf-i": index } as React.CSSProperties}
			className="wf-enter relative flex max-h-[calc(100dvh-13rem)] w-72 shrink-0 flex-col overflow-hidden rounded-lg border border-border bg-surface"
		>
			{/* semantic top accent — only for columns that map to a state */}
			{tone !== "neutral" && (
				<span aria-hidden className={cn("absolute inset-x-0 top-0 h-0.5", TONE_BAR[tone])} />
			)}

			<header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2.5">
				<h2 className="truncate text-[0.9375rem] leading-none font-semibold text-ink capitalize">
					{column.label}
				</h2>
				<span className="shrink-0 rounded-sm bg-overlay px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-muted tabular-nums">
					{count}
				</span>
			</header>

			<div className="flex flex-col gap-2 overflow-y-auto p-2.5">
				{count === 0 ? (
					<p className="px-1 py-1.5 font-mono text-[11px] text-ink-faint">No tickets</p>
				) : (
					column.tickets.map((ticket, i) => (
						<TicketCard key={ticket.path} ticket={ticket} index={i} onSelect={onSelect} />
					))
				)}
			</div>
		</section>
	);
}
