import { createFileRoute } from "@tanstack/react-router";

import { WayfinderBoard } from "@/components/wayfinder-board";

export const Route = createFileRoute("/")({
	// `folder` holds an opaque, hashed token for the last-opened tickets folder so
	// selection survives a reload without leaking the folder name into the URL.
	// The handle itself lives in IndexedDB (see lib/handle-store).
	validateSearch: (search: Record<string, unknown>): { folder?: string } => ({
		folder: typeof search.folder === "string" ? search.folder : undefined,
	}),
	component: Home,
});

function Home() {
	const { folder } = Route.useSearch();
	const navigate = Route.useNavigate();

	return (
		<WayfinderBoard
			folderId={folder}
			onFolderIdChange={(id) => navigate({ search: { folder: id }, replace: true })}
		/>
	);
}
