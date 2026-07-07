import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "wf-theme";

/**
 * Reads the theme the no-flash script (see __root.tsx) already applied to
 * <html>, and lets the user toggle it. Dark is the default. The class is the
 * source of truth so the hook stays in sync with the pre-hydration script.
 */
export function useTheme(): { theme: Theme; toggle: () => void } {
	const [theme, setTheme] = useState<Theme>("dark");

	// Sync with whatever the inline script set before React hydrated.
	useEffect(() => {
		setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
	}, []);

	const toggle = () => {
		setTheme((prev) => {
			const next: Theme = prev === "dark" ? "light" : "dark";
			const root = document.documentElement;
			root.classList.toggle("dark", next === "dark");
			try {
				localStorage.setItem(STORAGE_KEY, next);
			} catch {
				// storage may be unavailable (private mode); toggle still works for the session
			}
			return next;
		});
	};

	return { theme, toggle };
}
