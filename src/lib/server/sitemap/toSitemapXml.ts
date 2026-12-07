const escapeXml = (text: string): string =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const toUrlEntry =
	(origin: string) =>
	(href: string): string =>
		`<url><loc>${escapeXml(origin + href)}</loc></url>`;

export const toSitemapXml = (origin: string, hrefs: string[]): string =>
	[
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...hrefs.map(toUrlEntry(origin)),
		'</urlset>'
	].join('\n');
