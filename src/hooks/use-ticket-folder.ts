import { useCallback, useEffect, useRef, useState } from "react";

import {
	loadFromDataTransferItems,
	loadFromDirHandle,
	loadFromFileList,
	pickDirectory,
	supportsFSA,
} from "@/lib/loader";
import type { Ticket } from "@/lib/tickets";

const AUTO_REFRESH_MS = 5000;

export interface TicketFolder {
	tickets: Ticket[];
	/** true once any folder has been loaded */
	loaded: boolean;
	status: string;
	busy: boolean;
	/** whether the open folder is being polled for changes */
	autoRefreshing: boolean;
	canRefresh: boolean;
	openFolder: () => Promise<void>;
	refresh: () => Promise<void>;
	loadFiles: (files: FileList | File[]) => Promise<void>;
	loadDrop: (items: DataTransferItemList) => Promise<void>;
}

/**
 * Owns the loaded tickets and the (Chromium-only) directory handle used for
 * refresh + polling. Every filesystem call happens inside a user gesture or
 * an effect, so it only ever runs in the browser.
 */
export function useTicketFolder(): TicketFolder {
	const [tickets, setTickets] = useState<Ticket[]>([]);
	const [loaded, setLoaded] = useState(false);
	const [status, setStatus] = useState("no folder loaded");
	const [busy, setBusy] = useState(false);
	const [autoRefreshing, setAutoRefreshing] = useState(false);

	const dirHandle = useRef<FileSystemDirectoryHandle | null>(null);
	const refreshing = useRef(false);

	const apply = useCallback((next: Ticket[]) => {
		setTickets(next);
		setLoaded(true);
		setStatus(
			`${next.length} ticket${next.length === 1 ? "" : "s"} loaded` +
				(dirHandle.current
					? ` · auto-refreshing every ${AUTO_REFRESH_MS / 1000}s`
					: ""),
		);
	}, []);

	const openFolder = useCallback(async () => {
		if (!supportsFSA()) return; // caller falls back to the file input
		const handle = await pickDirectory();
		if (!handle) return;
		dirHandle.current = handle;
		setBusy(true);
		setStatus("loading…");
		try {
			apply(await loadFromDirHandle(handle));
			setAutoRefreshing(true);
		} finally {
			setBusy(false);
		}
	}, [apply]);

	const refresh = useCallback(async () => {
		if (!dirHandle.current) return;
		setBusy(true);
		setStatus("refreshing…");
		try {
			apply(await loadFromDirHandle(dirHandle.current));
		} finally {
			setBusy(false);
		}
	}, [apply]);

	const loadFiles = useCallback(
		async (files: FileList | File[]) => {
			setBusy(true);
			setStatus("loading…");
			try {
				apply(await loadFromFileList(files));
			} finally {
				setBusy(false);
			}
		},
		[apply],
	);

	const loadDrop = useCallback(
		async (items: DataTransferItemList) => {
			setBusy(true);
			setStatus("loading…");
			try {
				apply(await loadFromDataTransferItems(items));
			} finally {
				setBusy(false);
			}
		},
		[apply],
	);

	// Silently re-read the open folder every few seconds (FSA path only).
	useEffect(() => {
		if (!autoRefreshing) return;
		const timer = setInterval(async () => {
			if (!dirHandle.current || refreshing.current) return;
			refreshing.current = true;
			try {
				apply(await loadFromDirHandle(dirHandle.current));
			} catch {
				// folder may be gone/unreadable — keep the last view
			} finally {
				refreshing.current = false;
			}
		}, AUTO_REFRESH_MS);
		return () => clearInterval(timer);
	}, [autoRefreshing, apply]);

	return {
		tickets,
		loaded,
		status,
		busy,
		autoRefreshing,
		canRefresh: dirHandle.current !== null,
		openFolder,
		refresh,
		loadFiles,
		loadDrop,
	};
}
