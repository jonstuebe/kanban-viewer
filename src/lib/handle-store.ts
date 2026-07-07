/**
 * Persists the picked directory handle across reloads.
 *
 * A `FileSystemDirectoryHandle` can't be serialized into a URL, but it *is*
 * structured-cloneable, so we stash it in IndexedDB and put its name in the
 * URL. On reload we read the handle back and (if the browser still grants
 * permission) re-open the same folder without a fresh OS picker.
 */
const DB_NAME = "wayfinder";
const STORE = "handles";
const KEY = "ticket-folder";

function openDb(): Promise<IDBDatabase> {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => {
			req.result.createObjectStore(STORE);
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

function tx<T>(
	mode: IDBTransactionMode,
	run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
	return openDb().then(
		(db) =>
			new Promise<T>((resolve, reject) => {
				const store = db.transaction(STORE, mode).objectStore(STORE);
				const req = run(store);
				req.onsuccess = () => resolve(req.result);
				req.onerror = () => reject(req.error);
			}),
	);
}

export async function saveDirHandle(handle: FileSystemDirectoryHandle): Promise<void> {
	try {
		await tx("readwrite", (store) => store.put(handle, KEY));
	} catch {
		// IndexedDB may be unavailable (private mode, etc.) — persistence is best-effort.
	}
}

export async function loadDirHandle(): Promise<FileSystemDirectoryHandle | null> {
	try {
		const handle = await tx<FileSystemDirectoryHandle | undefined>("readonly", (store) =>
			store.get(KEY),
		);
		return handle ?? null;
	} catch {
		return null;
	}
}

export async function clearDirHandle(): Promise<void> {
	try {
		await tx("readwrite", (store) => store.delete(KEY));
	} catch {
		// ignore
	}
}

// Permission helpers — the FSA permission methods aren't in the standard DOM lib yet.
interface PermissionCapableHandle {
	queryPermission?: (opts: { mode: "read" | "readwrite" }) => Promise<PermissionState>;
	requestPermission?: (opts: { mode: "read" | "readwrite" }) => Promise<PermissionState>;
}

export async function queryReadPermission(
	handle: FileSystemDirectoryHandle,
): Promise<PermissionState> {
	const query = (handle as PermissionCapableHandle).queryPermission;
	if (!query) return "granted";
	return query.call(handle, { mode: "read" });
}

export async function requestReadPermission(
	handle: FileSystemDirectoryHandle,
): Promise<PermissionState> {
	const request = (handle as PermissionCapableHandle).requestPermission;
	if (!request) return "granted";
	return request.call(handle, { mode: "read" });
}

/**
 * An opaque, stable token for a folder — used as the `?folder=` value so the
 * URL never carries a readable folder name. The FSA API doesn't expose the
 * absolute path of a picked directory, so this hashes the only stable
 * identifier we have (`handle.name`). Same folder → same token.
 */
export async function hashFolderId(name: string): Promise<string> {
	try {
		const bytes = new TextEncoder().encode(name);
		const digest = await crypto.subtle.digest("SHA-256", bytes);
		return Array.from(new Uint8Array(digest))
			.map((b) => b.toString(16).padStart(2, "0"))
			.join("")
			.slice(0, 16);
	} catch {
		// no SubtleCrypto (non-secure context) — fall back to a simple FNV-1a hash
		let h = 0x811c9dc5;
		for (let i = 0; i < name.length; i++) {
			h ^= name.charCodeAt(i);
			h = Math.imul(h, 0x01000193);
		}
		return (h >>> 0).toString(16).padStart(8, "0");
	}
}
