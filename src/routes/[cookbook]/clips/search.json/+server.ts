import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findFeed } from '$lib/server/content/posts/queries';
import { toSearchIndex } from '$lib/server/content/posts/search/toSearchIndex';
import { listCookbookParams } from '$lib/server/content/tree/queries';

export const prerender = true;

export const entries = async () => {
	const index = await loadContent();
	return listCookbookParams(index).filter(({ cookbook }) => findFeed(index, cookbook).length > 0);
};

export const GET = async ({ params }) => {
	const posts = findFeed(await loadContent(), params.cookbook);
	if (posts.length === 0) error(404, 'No clips');
	return json(toSearchIndex(posts));
};
