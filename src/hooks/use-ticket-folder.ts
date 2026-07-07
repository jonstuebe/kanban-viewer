import { useCallback, useEffect, useRef, useState } from "react";

import {
	clearDirHandle,
	hashFolderId,
	loadDirHandle,
	queryReadPermission,
	requestReadPermission,
	saveDirHandle,
} from "@/lib/handle-store";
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
	/** a folder from a previous session is stored but needs a click to re-grant access */
	needsPermission: boolean;
	/** restoring a URL-named folder on load — render a loading state, not the empty state */
	restoring: boolean;
	/** human-readable name of the open (or stored-but-locked) folder, for display */
	folderLabel: string | undefined;
	openFolder: () => Promise<void>;
	resumeFolder: () => Promise<void>;
	refresh: () => Promise<void>;
	loadFiles: (files: FileList | File[]) => Promise<void>;
	loadDrop: (items: DataTransferItemList) => Promise<void>;
}

interface UseTicketFolderOptions {
	/** opaque folder token persisted in the URL, if any (see hashFolderId) */
	folderId?: string;
	/** update the URL when the opened folder changes (or is cleared) */
	onFolderIdChange: (id: string | undefined) => void;
}

/**
 * Owns the loaded tickets and the (Chromium-only) directory handle used for
 * refresh + polling. Every filesystem call happens inside a user gesture or
 * an effect, so it only ever runs in the browser.
 *
 * The handle is persisted to IndexedDB and its name to the URL, so a reload
 * can silently re-open the same folder when the browser still grants access,
 * or offer a one-click resume when it doesn't.
 */
export function useTicketFolder({
	folderId,
	onFolderIdChange,
}: UseTicketFolderOptions): TicketFolder {
	const [tickets, setTickets] = useState<Ticket[]>([]);
	const [loaded, setLoaded] = useState(false);
	const [status, setStatus] = useState(() => (folderId ? "restoring…" : "no folder loaded"));
	const [busy, setBusy] = useState(false);
	const [autoRefreshing, setAutoRefreshing] = useState(false);
	const [needsPermission, setNeedsPermission] = useState(false);
	const [folderLabel, setFolderLabel] = useState<string | undefined>(undefined);
	// True from first render whenever the URL names a folder, so we render a
	// loading state instead of flashing the empty state before restore resolves.
	const [restoring, setRestoring] = useState(() => Boolean(folderId));

	const dirHandle = useRef<FileSystemDirectoryHandle | null>(null);
	const refreshing = useRef(false);

	const apply = useCallback((next: Ticket[]) => {
		setTickets(next);
		setLoaded(true);
		setStatus(
			`${next.length} ticket${next.length === 1 ? "" : "s"} loaded` +
				(dirHandle.current ? ` · auto-refreshing every ${AUTO_REFRESH_MS / 1000}s` : ""),
		);
	}, []);

	const adoptHandle = useCallback(
		async (handle: FileSystemDirectoryHandle) => {
			dirHandle.current = handle;
			setNeedsPermission(false);
			setFolderLabel(handle.name);
			setBusy(true);
			setStatus("loading…");
			try {
				apply(await loadFromDirHandle(handle));
				setAutoRefreshing(true);
				await saveDirHandle(handle);
				onFolderIdChange(await hashFolderId(handle.name));
			} finally {
				setBusy(false);
			}
		},
		[apply, onFolderIdChange],
	);

	const openFolder = useCallback(async () => {
		if (!supportsFSA()) return; // caller falls back to the file input
		const handle = await pickDirectory();
		if (!handle) return;
		await adoptHandle(handle);
	}, [adoptHandle]);

	// Re-grant access to a folder stored from a previous session (needs a click).
	const resumeFolder = useCallback(async () => {
		const handle = dirHandle.current ?? (await loadDirHandle());
		if (!handle) {
			setNeedsPermission(false);
			return;
		}
		if ((await requestReadPermission(handle)) !== "granted") return;
		await adoptHandle(handle);
	}, [adoptHandle]);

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

	// On first mount, try to restore the folder named in the URL from IndexedDB.
	// If the browser still grants read access we reload silently; otherwise we
	// surface a one-click resume (permission requests need a user gesture).
	const restored = useRef(false);
	useEffect(() => {
		if (restored.current) return;
		restored.current = true;
		if (!folderId || !supportsFSA()) {
			setRestoring(false);
			return;
		}
		let cancelled = false;
		(async () => {
			try {
				const handle = await loadDirHandle();
				const matches = handle && (await hashFolderId(handle.name)) === folderId;
				if (cancelled || !handle || !matches) {
					// stored handle is gone or no longer matches the URL — drop the stale token
					if (!cancelled) onFolderIdChange(undefined);
					await clearDirHandle();
					return;
				}
				dirHandle.current = handle;
				setFolderLabel(handle.name);
				if ((await queryReadPermission(handle)) === "granted") {
					if (!cancelled) await adoptHandle(handle);
				} else if (!cancelled) {
					setNeedsPermission(true);
					setStatus(`click to reopen “${handle.name}”`);
				}
			} finally {
				if (!cancelled) setRestoring(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [folderId, adoptHandle, onFolderIdChange]);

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
		needsPermission,
		restoring,
		folderLabel,
		openFolder,
		resumeFolder,
		refresh,
		loadFiles,
		loadDrop,
	};
}
