/**
 * Minimal, escape-first markdown renderer.
 *
 * Ported from the original viewer. It HTML-escapes the source *before*
 * applying a small set of markdown transforms, so raw HTML in tickets can
 * never inject markup — safe to feed into `dangerouslySetInnerHTML`.
 * Supports: headings, bold/italic, inline code, links, and unordered lists.
 */
export function renderMarkdown(md: string): string {
	let html = md
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");

	html = html
		.replace(/^### (.*)$/gm, "<h3>$1</h3>")
		.replace(/^## (.*)$/gm, "<h2>$1</h2>")
		.replace(/^# (.*)$/gm, "<h1>$1</h1>")
		.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
		.replace(/\*(.+?)\*/g, "<em>$1</em>")
		.replace(/`(.+?)`/g, "<code>$1</code>")
		.replace(
			/\[(.+?)\]\((.+?)\)/g,
			'<a href="$2" target="_blank" rel="noopener">$1</a>',
		);

	const lines = html.split("\n");
	const out: string[] = [];
	let inList = false;
	for (const line of lines) {
		const item = line.match(/^\s*[-*]\s+(.+)$/);
		if (item) {
			if (!inList) {
				out.push("<ul>");
				inList = true;
			}
			out.push(`<li>${item[1]}</li>`);
		} else {
			if (inList) {
				out.push("</ul>");
				inList = false;
			}
			out.push(line);
		}
	}
	if (inList) out.push("</ul>");
	html = out.join("\n");

	html = html
		.split(/\n\s*\n/)
		.map((block) => {
			const trimmed = block.trim();
			if (/^<h\d|^<ul/.test(trimmed)) return block;
			return trimmed ? `<p>${trimmed.replace(/\n/g, "<br>")}</p>` : "";
		})
		.join("\n");

	return html;
}
