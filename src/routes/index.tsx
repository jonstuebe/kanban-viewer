import { createFileRoute } from "@tanstack/react-router";

import { WayfinderBoard } from "@/components/wayfinder-board";

export const Route = createFileRoute("/")({
	// `folder` holds the name of the last-opened tickets folder so it survives a
	// reload. The handle itself lives in IndexedDB (see lib/handle-store).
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
			folderName={folder}
			onFolderNameChange={(name) => navigate({ search: { folder: name }, replace: true })}
		/>
	);
}
