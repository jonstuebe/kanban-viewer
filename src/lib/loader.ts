/**
 * Reading tickets from the local filesystem. Three sources, all client-only:
 *   1. File System Access API directory handle (Chromium) — supports refresh
 *   2. <input type="file" webkitdirectory> fallback (any browser)
 *   3. drag & drop of a folder (webkitGetAsEntry)
 *
 * Nothing leaves the browser: every file is read locally.
 */
import { deriveTicket, type Ticket } from "@/lib/tickets";

// The File System Access API isn't in the standard TS DOM lib yet.
interface DirectoryPickerWindow {
	showDirectoryPicker?: () => Promise<FileSystemDirectoryHandle>;
}

export function supportsFSA(): boolean {
	return (
		typeof window !== "undefined" &&
		typeof (window as DirectoryPickerWindow).showDirectoryPicker === "function"
	);
}

export async function pickDirectory(): Promise<FileSystemDirectoryHandle | null> {
	const picker = (window as DirectoryPickerWindow).showDirectoryPicker;
	if (!picker) return null;
	try {
		return await picker();
	} catch {
		// user cancelled the picker
		return null;
	}
}

const isMarkdown = (name: string) => name.toLowerCase().endsWith(".md");

export async function loadFromFileList(
	files: FileList | File[],
): Promise<Ticket[]> {
	const tickets: Ticket[] = [];
	for (const f of Array.from(files)) {
		if (!isMarkdown(f.name)) continue;
		const text = await f.text();
		const relPath =
			(f as File & { webkitRelativePath?: string }).webkitRelativePath ||
			f.name;
		tickets.push(deriveTicket(relPath, text));
	}
	return tickets;
}

export async function loadFromDirHandle(
	handle: FileSystemDirectoryHandle,
): Promise<Ticket[]> {
	const tickets: Ticket[] = [];
	async function walk(dir: FileSystemDirectoryHandle, prefix: string) {
		// `entries()` is part of the FSA spec; iterate name/handle pairs.
		for await (const [name, entry] of (
			dir as unknown as {
				entries: () => AsyncIterable<[string, FileSystemHandle]>;
			}
		).entries()) {
			if (entry.kind === "file" && isMarkdown(name)) {
				const file = await (entry as FileSystemFileHandle).getFile();
				const text = await file.text();
				tickets.push(deriveTicket(prefix + name, text));
			} else if (entry.kind === "directory") {
				await walk(entry as FileSystemDirectoryHandle, `${prefix}${name}/`);
			}
		}
	}
	await walk(handle, "");
	return tickets;
}

export async function loadFromDataTransferItems(
	items: DataTransferItemList,
): Promise<Ticket[]> {
	const tickets: Ticket[] = [];

	async function walkEntry(entry: FileSystemEntry, prefix: string) {
		if (entry.isFile) {
			if (!isMarkdown(entry.name)) return;
			const file = await new Promise<File>((resolve, reject) =>
				(entry as FileSystemFileEntry).file(resolve, reject),
			);
			const text = await file.text();
			tickets.push(deriveTicket(prefix + entry.name, text));
		} else if (entry.isDirectory) {
			const reader = (entry as FileSystemDirectoryEntry).createReader();
			// readEntries yields in batches; drain until it returns nothing.
			while (true) {
				const batch = await new Promise<FileSystemEntry[]>((resolve, reject) =>
					reader.readEntries(resolve, reject),
				);
				if (batch.length === 0) break;
				for (const child of batch) {
					await walkEntry(child, `${prefix}${entry.name}/`);
				}
			}
		}
	}

	const roots: FileSystemEntry[] = [];
	for (let i = 0; i < items.length; i++) {
		const entry = items[i].webkitGetAsEntry?.();
		if (entry) roots.push(entry);
	}
	for (const entry of roots) {
		await walkEntry(entry, "");
	}
	return tickets;
}
