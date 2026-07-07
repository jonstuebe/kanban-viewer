import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ClaimBadge, TypeBadge } from "@/components/ticket-badges";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import type { Ticket } from "@/lib/tickets";

export function TicketDialog({ ticket, onClose }: { ticket: Ticket | null; onClose: () => void }) {
	return (
		<Dialog
			open={ticket !== null}
			onOpenChange={(open) => {
				if (!open) onClose();
			}}
		>
			<DialogContent className="max-h-[85vh] gap-3 overflow-y-auto sm:max-w-2xl">
				{ticket && (
					<>
						<DialogHeader className="gap-1.5">
							<div className="font-mono text-[11px] break-all text-amber">
								{ticket.id} · {ticket.path}
							</div>
							<DialogTitle className="font-serif text-2xl leading-tight font-medium">
								{ticket.title}
							</DialogTitle>
							<DialogDescription className="font-mono text-[11px] text-muted-foreground">
								status: {ticket.statusRaw}
								{ticket.tags.length ? ` · ${ticket.tags.join(", ")}` : ""}
							</DialogDescription>
						</DialogHeader>

						{(ticket.type || ticket.claimed) && (
							<div className="flex flex-wrap items-center gap-1.5">
								<TypeBadge ticket={ticket} />
								<ClaimBadge ticket={ticket} />
							</div>
						)}

						<div className="prose prose-sm prose-invert max-w-none prose-headings:font-serif prose-headings:font-medium prose-a:text-moss-bright prose-code:rounded prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-code:before:content-none prose-code:after:content-none">
							<Markdown
								remarkPlugins={[remarkGfm]}
								components={{
									a: ({ href, children }) => (
										<a href={href} target="_blank" rel="noopener noreferrer">
											{children}
										</a>
									),
								}}
							>
								{ticket.body || "*(no body content)*"}
							</Markdown>
						</div>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
