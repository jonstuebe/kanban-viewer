import { FolderOpen, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { BoardColumn } from "@/components/board-column";
import { TicketDialog } from "@/components/ticket-dialog";
import { Button } from "@/components/ui/button";
import { useTicketFolder } from "@/hooks/use-ticket-folder";
import { supportsFSA } from "@/lib/loader";
import { groupIntoColumns, type Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

export function WayfinderBoard() {
	const folder = useTicketFolder();
	const [selected, setSelected] = useState<Ticket | null>(null);
	const [dragging, setDragging] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const columns = useMemo(
		() => groupIntoColumns(folder.tickets),
		[folder.tickets],
	);

	// `webkitdirectory` isn't in React's input types — set it imperatively.
	useEffect(() => {
		const el = fileInputRef.current;
		if (el) el.setAttribute("webkitdirectory", "");
	}, []);

	const openFolder = () => {
		if (supportsFSA()) {
			void folder.openFolder();
		} else {
			fileInputRef.current?.click();
		}
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: page-level folder drop target; drag-and-drop has no keyboard equivalent and the folder picker button is the accessible path
		<div
			className="min-h-dvh"
			onDragOver={(e) => {
				e.preventDefault();
				setDragging(true);
			}}
			onDragEnter={(e) => {
				e.preventDefault();
				setDragging(true);
			}}
			onDragLeave={() => setDragging(false)}
			onDrop={(e) => {
				e.preventDefault();
				setDragging(false);
				if (e.dataTransfer.items?.length) {
					void folder.loadDrop(e.dataTransfer.items);
				}
			}}
		>
			<header className="flex flex-wrap items-end justify-between gap-4 border-b border-border px-8 pt-7 pb-4.5">
				<div className="flex flex-col gap-1">
					<span className="font-mono text-[11px] tracking-[0.18em] text-moss-bright uppercase">
						Wayfinder · Ticket Map
					</span>
					<h1 className="text-3xl font-medium tracking-tight">
						Wayfinder Board
					</h1>
					<p className="text-[13px] text-muted-foreground">
						A live view of the tickets charting a route through the fog.
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2.5">
					<span className="font-mono text-[11px] text-muted-foreground">
						{folder.status}
					</span>
					{folder.canRefresh && (
						<Button
							variant="outline"
							size="sm"
							onClick={() => void folder.refresh()}
							disabled={folder.busy}
							className="font-mono text-xs"
						>
							<RefreshCw className={cn(folder.busy && "animate-spin")} />
							Refresh
						</Button>
					)}
					<Button
						size="sm"
						onClick={openFolder}
						disabled={folder.busy}
						className="font-mono text-xs"
					>
						<FolderOpen />
						Open tickets folder
					</Button>
					<input
						ref={fileInputRef}
						type="file"
						multiple
						className="hidden"
						onChange={(e) => {
							if (e.target.files) void folder.loadFiles(e.target.files);
						}}
					/>
				</div>
			</header>

			<main className="px-8 pt-5.5 pb-16">
				{folder.loaded && columns.length > 0 ? (
					<div className="flex items-start gap-4.5 overflow-x-auto pb-5">
						{columns.map((column, index) => (
							<BoardColumn
								key={column.status}
								column={column}
								index={index}
								onSelect={setSelected}
							/>
						))}
					</div>
				) : (
					<div
						className={cn(
							"mt-4 rounded-md border border-dashed border-border px-5 py-16 text-center font-mono text-[13px] text-muted-foreground transition-colors",
							dragging && "border-moss-bright bg-moss/6 text-moss-bright",
						)}
					>
						Drop your wayfinder tickets folder here, or{" "}
						<strong className="text-foreground">Open tickets folder</strong>{" "}
						above.
						<br />
						Reads local <span className="text-foreground">.md</span> ticket
						files — nothing leaves your browser.
					</div>
				)}
			</main>

			<TicketDialog ticket={selected} onClose={() => setSelected(null)} />
		</div>
	);
}
