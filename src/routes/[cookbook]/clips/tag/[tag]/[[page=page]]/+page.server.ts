import { error, redirect } from '@sveltejs/kit';
import { MIN_INDEXED_TAG_POSTS } from '$lib/config/clips';
import { loadContent } from '$lib/server/content';
import { tagListing } from '$lib/server/content/posts/listing';
import { findFeed, listTagParams, tagPage } from '$lib/server/content/posts/queries';
import { findCookbook } from '$lib/server/content/tree/queries';
import { tagHref } from '$lib/utils/paths/clipsHrefs';

export const entries = async () => listTagParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const n = params.page === undefined ? 1 : Number(params.page);
	if (params.page !== undefined && n === 1) redirect(308, tagHref(params.cookbook, params.tag));
	const cookbook = findCookbook(index, params.cookbook);
	const page = tagPage(index, params.cookbook, params.tag, n);
	if (!cookbook || !page) error(404, 'Page not found');
	const thin = page.total < MIN_INDEXED_TAG_POSTS;
	return { clips: tagListing(cookbook, findFeed(index, cookbook.slug), params.tag, page, thin) };
};
