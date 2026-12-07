import { siteOrigin } from '$lib/config/site';
import { loadContent } from '$lib/server/content';
import { flattenFolders } from '$lib/server/content/tree/nodes/flattenFolders';
import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';
import { listedCookbooks } from '$lib/server/content/tree/queries';
import { toSitemapXml } from '$lib/server/sitemap/toSitemapXml';
import type { ContentIndex } from '$lib/types/content';

export const prerender = true;

const toHrefs = (index: ContentIndex): string[] =>
	listedCookbooks(index).flatMap((cookbook) => [
		cookbook.href,
		...flattenFolders(cookbook.items).map((folder) => folder.href),
		...flattenPages(cookbook.items).map((page) => page.href)
	]);

export const GET = async () =>
	new Response(toSitemapXml(siteOrigin, toHrefs(await loadContent())), {
		headers: { 'Content-Type': 'application/xml' }
	});
