import { Diamond, Flag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

/** A ticket's kind — moss-green, to sit apart from the amber claim. */
export function TypeBadge({
	ticket,
	className,
}: {
	ticket: Ticket;
	className?: string;
}) {
	if (!ticket.type) return null;
	return (
		<Badge
			variant="outline"
			className={cn(
				"gap-1 border-moss/45 bg-moss/12 font-mono text-[9px] tracking-wider text-moss-bright uppercase",
				className,
			)}
		>
			<Diamond className="size-2.5 fill-current" />
			{ticket.type}
		</Badge>
	);
}

/** A staked claim — amber, lantern-lit. */
export function ClaimBadge({
	ticket,
	className,
}: {
	ticket: Ticket;
	className?: string;
}) {
	if (!ticket.claimed) return null;
	return (
		<Badge
			variant="outline"
			className={cn(
				"gap-1 border-amber/45 bg-amber/10 font-mono text-[9px] tracking-wider text-amber uppercase",
				className,
			)}
		>
			<Flag className="size-2.5" />
			claimed
			{ticket.claimant ? (
				<span className="text-foreground normal-case">
					by {ticket.claimant}
				</span>
			) : null}
		</Badge>
	);
}
