import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findFeed } from '$lib/server/content/posts/queries';
import { listedCookbooks } from '$lib/server/content/tree/queries';
import { toPostsShard } from '$lib/server/switcher/toPostsShard';

export const prerender = true;

export const entries = async () => {
	const index = await loadContent();
	return listedCookbooks(index)
		.filter(({ slug }) => findFeed(index, slug).length > 0)
		.map(({ slug }) => ({ cookbook: slug }));
};

export const GET = async ({ params }) => {
	const posts = findFeed(await loadContent(), params.cookbook);
	if (posts.length === 0) error(404, 'No clips');
	return json(toPostsShard(posts));
};
