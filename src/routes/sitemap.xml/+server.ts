import { siteOrigin } from '$lib/config/site';
import { loadContent } from '$lib/server/content';
import { listedCookbooks } from '$lib/server/content/tree/queries';
import { toSitemapXml } from '$lib/server/sitemap/toSitemapXml';
import type { ContentIndex } from '$lib/types/content';

export const prerender = true;

const toHrefs = (index: ContentIndex): string[] =>
	listedCookbooks(index).flatMap((cookbook) => [
		cookbook.href,
		...cookbook.guides.flatMap((guide) => guide.sections.map((section) => section.href))
	]);

export const GET = async () =>
	new Response(toSitemapXml(siteOrigin, toHrefs(await loadContent())), {
		headers: { 'Content-Type': 'application/xml' }
	});
