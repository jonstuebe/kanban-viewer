import { ClaimChip, TypeChip } from "@/components/ticket-badges";
import type { Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

export function TicketCard({
	ticket,
	index = 0,
	onSelect,
}: {
	ticket: Ticket;
	index?: number;
	onSelect: (ticket: Ticket) => void;
}) {
	const hasMeta = Boolean(ticket.type) || ticket.claimed;

	return (
		<button
			type="button"
			onClick={() => onSelect(ticket)}
			style={{ "--wf-i": index } as React.CSSProperties}
			className={cn(
				"wf-enter group flex w-full cursor-pointer flex-col gap-2 rounded-lg border bg-elevated p-3 text-left",
				"transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out)]",
				"hover:shadow-[var(--shadow-lift)]",
				"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none",
				ticket.claimed ? "border-warning/70" : "border-border hover:border-border-strong",
			)}
		>
			<span className="font-mono text-[11px] leading-none tracking-tight text-ink-muted">
				{ticket.id}
			</span>
			<span className="text-sm leading-snug font-medium text-ink text-pretty">{ticket.title}</span>

			{hasMeta && (
				<div className="mt-0.5 flex flex-wrap items-center gap-1.5">
					<ClaimChip ticket={ticket} />
					<TypeChip ticket={ticket} />
				</div>
			)}
		</button>
	);
}
