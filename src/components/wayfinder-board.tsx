import { FolderOpen, Moon, RefreshCw, RotateCcw, Sun } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { BoardColumn } from "@/components/board-column";
import { TicketDialog } from "@/components/ticket-dialog";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { useTicketFolder } from "@/hooks/use-ticket-folder";
import { supportsFSA } from "@/lib/loader";
import { groupIntoColumns, type Ticket } from "@/lib/tickets";
import { cn } from "@/lib/utils";

export function WayfinderBoard({
	folderId,
	onFolderIdChange,
}: {
	folderId?: string;
	onFolderIdChange: (id: string | undefined) => void;
}) {
	const folder = useTicketFolder({ folderId, onFolderIdChange });
	const { theme, toggle } = useTheme();
	const [selected, setSelected] = useState<Ticket | null>(null);
	const [dragging, setDragging] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const columns = useMemo(() => groupIntoColumns(folder.tickets), [folder.tickets]);
	const hasBoard = folder.loaded && columns.length > 0;

	// `webkitdirectory` isn't in React's input types — set it imperatively.
	useEffect(() => {
		fileInputRef.current?.setAttribute("webkitdirectory", "");
	}, []);

	const openFolder = () => {
		if (supportsFSA()) {
			void folder.openFolder();
		} else {
			fileInputRef.current?.click();
		}
	};

	return (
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
			onDragLeave={(e) => {
				// only clear when the pointer actually leaves the window
				if (e.relatedTarget === null) setDragging(false);
			}}
			onDrop={(e) => {
				e.preventDefault();
				setDragging(false);
				if (e.dataTransfer.items?.length) {
					void folder.loadDrop(e.dataTransfer.items);
				}
			}}
		>
			<header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border px-6 py-4 sm:px-8">
				<div className="flex flex-col gap-0.5">
					<h1 className="text-2xl leading-none font-semibold tracking-[-0.01em] text-ink">
						Wayfinder Board
					</h1>
					<p className="text-sm text-ink-muted">A live board of your markdown tickets.</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					{folder.canRefresh && (
						<Button
							variant="secondary"
							size="sm"
							onClick={() => void folder.refresh()}
							disabled={folder.busy}
						>
							<RefreshCw className={cn(folder.busy && "animate-spin")} />
							Refresh
						</Button>
					)}
					<Button size="sm" onClick={openFolder} disabled={folder.busy}>
						<FolderOpen />
						{hasBoard ? "Change folder" : "Open folder"}
					</Button>
					<Button
						variant="secondary"
						size="icon-sm"
						onClick={toggle}
						aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
					>
						{theme === "dark" ? <Moon /> : <Sun />}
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

			<main className="px-6 py-6 sm:px-8">
				{hasBoard ? (
					<div className="flex items-start gap-4 overflow-x-auto pb-4">
						{columns.map((column, index) => (
							<BoardColumn
								key={column.status}
								column={column}
								index={index}
								onSelect={setSelected}
							/>
						))}
					</div>
				) : folder.restoring ? (
					<BoardSkeleton />
				) : (
					<div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-6 py-16 text-center">
						{folder.needsPermission && folder.folderLabel ? (
							<>
								<p className="text-sm text-ink-muted">
									Pick up where you left off with{" "}
									<span className="font-medium text-ink">“{folder.folderLabel}”</span>.
								</p>
								<Button size="sm" onClick={() => void folder.resumeFolder()} disabled={folder.busy}>
									<RotateCcw />
									Reopen folder
								</Button>
							</>
						) : (
							<p className="text-sm text-ink-muted">
								Drop a tickets folder here, or{" "}
								<button
									type="button"
									onClick={openFolder}
									className="font-medium text-ink underline decoration-border-strong underline-offset-2 hover:decoration-current"
								>
									open one
								</button>{" "}
								from the toolbar.
							</p>
						)}
						<p className="font-mono text-[11px] text-ink-faint">
							Reads local .md files — nothing leaves your browser.
						</p>
					</div>
				)}
			</main>

			{/* drag feedback — clear target while a folder is being dropped anywhere */}
			<div
				aria-hidden
				className={cn(
					"pointer-events-none fixed inset-3 z-40 flex items-center justify-center rounded-xl border-2 border-dashed border-info bg-info/8 transition-opacity duration-150 ease-[var(--ease-out)]",
					dragging ? "opacity-100" : "opacity-0",
				)}
			>
				<span className="rounded-md bg-elevated px-3 py-1.5 font-mono text-xs text-ink shadow-[var(--shadow-lift)]">
					Drop to load folder
				</span>
			</div>

			<TicketDialog ticket={selected} onClose={() => setSelected(null)} />
		</div>
	);
}

// Mirrors the real column layout so restoring a folder from the URL doesn't
// flash the empty state before cards render.
const SKELETON_COLUMNS = [3, 2, 4, 2];

function BoardSkeleton() {
	return (
		<div
			aria-hidden
			className="flex items-start gap-4 overflow-hidden pb-4"
			role="status"
			aria-label="Loading board"
		>
			{SKELETON_COLUMNS.map((cards, col) => (
				<div
					key={col}
					className="flex w-72 shrink-0 animate-pulse flex-col overflow-hidden rounded-lg border border-border bg-surface"
				>
					<div className="flex items-center justify-between border-b border-border px-3 py-2.5">
						<div className="h-3.5 w-24 rounded bg-overlay" />
						<div className="h-4 w-5 rounded-sm bg-overlay" />
					</div>
					<div className="flex flex-col gap-2 p-2.5">
						{Array.from({ length: cards }).map((_, i) => (
							<div key={i} className="rounded-md border border-border bg-elevated p-3">
								<div className="mb-2 h-3 w-4/5 rounded bg-overlay" />
								<div className="h-3 w-2/5 rounded bg-overlay" />
							</div>
						))}
					</div>
				</div>
			))}
		</div>
	);
}
