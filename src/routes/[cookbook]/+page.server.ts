import { redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { buildFeedLandingHead, buildOutlineHead } from '$lib/server/guide/buildLandingHead';
import { feedListing } from '$lib/server/content/posts/listing';
import { feedPage, findFeed } from '$lib/server/content/posts/queries';
import { findCookbook, listCookbookParams } from '$lib/server/content/tree/queries';
import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';

export const entries = async () => listCookbookParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const cookbook = findCookbook(index, params.cookbook);
	const page = feedPage(index, params.cookbook, 1);
	if (cookbook && page) {
		const clips = feedListing(cookbook, findFeed(index, cookbook.slug), page);
		return { clips, head: buildFeedLandingHead(cookbook) };
	}
	const firstPage = cookbook && flattenPages(cookbook.items)[0];
	if (firstPage) redirect(307, firstPage.href);
	return { clips: null, head: cookbook ? buildOutlineHead(cookbook) : '' };
};
