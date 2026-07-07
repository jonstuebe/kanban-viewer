import { ClaimBadge, TypeBadge } from "@/components/ticket-badges";
import { Badge } from "@/components/ui/badge";
import type { Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

export function TicketCard({
	ticket,
	onSelect,
}: {
	ticket: Ticket;
	onSelect: (ticket: Ticket) => void;
}) {
	return (
		<button
			type="button"
			onClick={() => onSelect(ticket)}
			className={cn(
				"group relative w-full cursor-pointer rounded-md border border-border bg-card p-3 text-left",
				"transition-[transform,border-color] duration-150 hover:-translate-y-px hover:border-moss-bright",
				"focus-visible:border-moss-bright focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none",
				ticket.claimed && "wf-claimed hover:border-amber",
			)}
		>
			<div className="font-mono text-[10px] tracking-wide text-amber">
				{ticket.id}
			</div>
			<div className="mt-1 text-sm leading-snug text-foreground">
				{ticket.title}
			</div>

			{ticket.tags.length > 0 && (
				<div className="mt-2 flex flex-wrap gap-1.5">
					{ticket.tags.map((tag) => (
						<Badge
							key={tag}
							variant="outline"
							className="border-border font-mono text-[9px] tracking-wide text-muted-foreground"
						>
							{tag}
						</Badge>
					))}
				</div>
			)}

			{(ticket.type || ticket.claimed) && (
				<div className="mt-2.5 flex flex-wrap items-center gap-1.5">
					<TypeBadge ticket={ticket} />
					<ClaimBadge ticket={ticket} />
				</div>
			)}
		</button>
	);
}
