import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ClaimChip, StatusChip, TypeChip } from "@/components/ticket-badges";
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
			<DialogContent className="max-h-[85vh] gap-4 overflow-y-auto sm:max-w-2xl">
				{ticket && <TicketDetail ticket={ticket} />}
			</DialogContent>
		</Dialog>
	);
}

function TicketDetail({ ticket }: { ticket: Ticket }) {
	// The id falls back to the filename, so `id · path` is often the same name
	// twice. Show the path only when it adds something (a folder, or a distinct id).
	const fileName = ticket.path.split("/").pop() ?? ticket.path;
	const idIsFileName = fileName.replace(/\.md$/i, "") === ticket.id;
	const meta = idIsFileName ? ticket.path : `${ticket.id} · ${ticket.path}`;

	return (
		<>
			<DialogHeader className="gap-2 pr-6">
				<DialogTitle className="text-xl leading-tight font-semibold tracking-[-0.005em] text-balance">
					{ticket.title}
				</DialogTitle>
				<DialogDescription className="font-mono text-[11px] break-all text-ink-muted">
					{meta}
				</DialogDescription>
			</DialogHeader>

			<div className="flex flex-wrap items-center gap-1.5">
				<StatusChip ticket={ticket} />
				<ClaimChip ticket={ticket} />
				<TypeChip ticket={ticket} />
				{ticket.tags.map((tag) => (
					<span
						key={tag}
						className="inline-flex items-center rounded-sm bg-overlay px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-faint"
					>
						{tag}
					</span>
				))}
			</div>

			<div className="wf-prose prose prose-sm max-w-[70ch]">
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
	);
}
