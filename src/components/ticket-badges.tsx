import { type StatusTone, statusTone, type Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

const TONE_DOT: Record<StatusTone, string> = {
	danger: "bg-danger",
	info: "bg-info",
	success: "bg-success",
	neutral: "bg-ink-faint",
};

const chipBase =
	"inline-flex items-center gap-1.5 rounded-sm px-1.5 py-0.5 font-mono text-[11px] leading-none";

/** A 6px status dot, colored by the status's semantic tone. */
export function StatusDot({ status, className }: { status: string; className?: string }) {
	return (
		<span
			aria-hidden
			className={cn("size-1.5 shrink-0 rounded-full", TONE_DOT[statusTone(status)], className)}
		/>
	);
}

/** status key + tone dot. The dot carries color; the text stays neutral. */
export function StatusChip({ ticket, className }: { ticket: Ticket; className?: string }) {
	return (
		<span className={cn(chipBase, "text-ink-muted", className)}>
			<StatusDot status={ticket.status} />
			{ticket.statusRaw}
		</span>
	);
}

/** A ticket's kind — monochrome metadata, not status. */
export function TypeChip({ ticket, className }: { ticket: Ticket; className?: string }) {
	if (!ticket.type) return null;
	return (
		<span className={cn(chipBase, "bg-overlay text-ink-muted", className)}>{ticket.type}</span>
	);
}

/** A staked claim — the system's single amber signal. Dot + owner name. */
export function ClaimChip({ ticket, className }: { ticket: Ticket; className?: string }) {
	if (!ticket.claimed) return null;
	return (
		<span
			className={cn(
				chipBase,
				"bg-warning/12 text-warning",
				"[.dark_&]:text-[color-mix(in_oklch,var(--warning),white_15%)]",
				className,
			)}
		>
			<span aria-hidden className="size-1.5 shrink-0 rounded-full bg-warning" />
			{ticket.claimant ? `claimed · ${ticket.claimant}` : "claimed"}
		</span>
	);
}
