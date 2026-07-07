import { TicketCard } from "@/components/ticket-card";
import type { Column, Ticket } from "@/lib/tickets";

export function BoardColumn({
	column,
	index,
	onSelect,
}: {
	column: Column;
	index: number;
	onSelect: (ticket: Ticket) => void;
}) {
	// fog thins out as tickets move rightward toward "done"
	const fogOpacity = Math.max(0, 0.16 - index * 0.045);
	const count = column.tickets.length;

	return (
		<div className="relative flex max-h-[calc(100vh-220px)] w-70 shrink-0 flex-col overflow-hidden rounded-lg border border-border bg-card/70">
			{fogOpacity > 0 && (
				<div
					aria-hidden
					className="pointer-events-none absolute inset-0 mix-blend-overlay bg-fog"
					style={{ opacity: fogOpacity }}
				/>
			)}

			<div className="relative z-10 border-b border-border px-4 pt-3.5 pb-3">
				<div className="font-mono text-xs tracking-wide text-foreground uppercase">
					{column.label}
				</div>
				<div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
					{count} ticket{count === 1 ? "" : "s"}
				</div>
			</div>

			<div className="relative z-10 flex flex-col gap-2.5 overflow-y-auto p-3">
				{count === 0 ? (
					<div className="px-0.5 py-1.5 font-mono text-[11px] text-muted-foreground">
						— none —
					</div>
				) : (
					column.tickets.map((ticket) => (
						<TicketCard key={ticket.path} ticket={ticket} onSelect={onSelect} />
					))
				)}
			</div>
		</div>
	);
}
