import { createFileRoute } from "@tanstack/react-router";

import { WayfinderBoard } from "@/components/wayfinder-board";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return <WayfinderBoard />;
}
