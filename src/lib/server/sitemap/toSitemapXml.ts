export type SitemapEntry = { href: string; priority?: number };

const escapeXml = (text: string): string =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const priorityTag = (priority: number | undefined): string =>
	priority === undefined ? '' : `<priority>${priority.toFixed(1)}</priority>`;

const toUrlEntry =
	(origin: string) =>
	({ href, priority }: SitemapEntry): string =>
		`<url><loc>${escapeXml(origin + href)}</loc>${priorityTag(priority)}</url>`;

export const toSitemapXml = (origin: string, entries: SitemapEntry[]): string =>
	[
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...entries.map(toUrlEntry(origin)),
		'</urlset>'
	].join('\n');
