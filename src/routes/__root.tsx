import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

// Applied before first paint so the stored theme never flashes. Dark by default.
const NO_FLASH_THEME = `(function(){try{var t=localStorage.getItem("wf-theme");var d=document.documentElement;d.classList.toggle("dark",t!=="light");}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Wayfinder Board",
			},
			{
				name: "description",
				content: "A local-first kanban viewer for markdown tickets. Nothing leaves your browser.",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="dark" suppressHydrationWarning>
			<head>
				{/* static, self-authored no-flash theme snippet; must run before paint */}
				<script dangerouslySetInnerHTML={{ __html: NO_FLASH_THEME }} />
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
