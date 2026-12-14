import { siteOrigin } from '$lib/config/site';
import { glossarySitemapHrefs } from '$lib/server/content/glossary/sitemapHrefs';
import { loadContent } from '$lib/server/content';
import { resourcesSitemapHrefs } from '$lib/server/content/resources/sitemapHrefs';
import { clipsSitemapHrefs } from '$lib/server/content/posts/sitemapHrefs';
import { flattenFolders } from '$lib/server/content/tree/nodes/flattenFolders';
import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';
import { listedCookbooks } from '$lib/server/content/tree/queries';
import { toSitemapXml, type SitemapEntry } from '$lib/server/sitemap/toSitemapXml';
import type { ContentIndex, Cookbook } from '$lib/types/content';

export const prerender = true;

const guideHrefs = (cookbook: Cookbook): string[] => [
	cookbook.href,
	...flattenFolders(cookbook.items).map((folder) => folder.href),
	...flattenPages(cookbook.items).map((page) => page.href)
];

const toHrefs = (index: ContentIndex): string[] => {
	const listed = listedCookbooks(index);
	return [
		...listed.flatMap(guideHrefs),
		...glossarySitemapHrefs(listed),
		...resourcesSitemapHrefs(listed),
		...clipsSitemapHrefs(
			index,
			listed.map(({ slug }) => slug)
		)
	];
};

const HOME_PRIORITY = 1;

const toEntries = (index: ContentIndex): SitemapEntry[] => [
	{ href: '/', priority: HOME_PRIORITY },
	...toHrefs(index).map((href) => ({ href }))
];

export const GET = async () =>
	new Response(toSitemapXml(siteOrigin, toEntries(await loadContent())), {
		headers: { 'Content-Type': 'application/xml' }
	});
