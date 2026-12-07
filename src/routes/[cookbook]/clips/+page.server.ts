import { redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { listCookbookParams } from '$lib/server/content/tree/queries';
import { findFeed } from '$lib/server/content/posts/queries';
import { clipsHref } from '$lib/utils/paths/clipsHrefs';

export const entries = async () => {
	const index = await loadContent();
	return listCookbookParams(index).filter(({ cookbook }) => findFeed(index, cookbook).length > 0);
};

export const load = ({ params }) => redirect(308, clipsHref(params.cookbook));
