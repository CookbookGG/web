import { error, redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { feedListing } from '$lib/server/content/posts/listing';
import { feedPage, findFeed, listClipsParams } from '$lib/server/content/posts/queries';
import { findCookbook, listCookbookParams } from '$lib/server/content/tree/queries';
import { clipsHref } from '$lib/utils/paths/clipsHrefs';

export const entries = async () => {
	const index = await loadContent();
	const firstPages = listCookbookParams(index)
		.filter(({ cookbook }) => findFeed(index, cookbook).length > 0)
		.map(({ cookbook }) => ({ cookbook, page: '1' }));
	return [...firstPages, ...listClipsParams(index)];
};

export const load = async ({ params }) => {
	const index = await loadContent();
	const n = Number(params.page);
	if (n === 1) redirect(308, clipsHref(params.cookbook));
	const cookbook = findCookbook(index, params.cookbook);
	const page = feedPage(index, params.cookbook, n);
	if (!cookbook || !page) error(404, 'Page not found');
	return { clips: feedListing(cookbook, findFeed(index, cookbook.slug), page) };
};
