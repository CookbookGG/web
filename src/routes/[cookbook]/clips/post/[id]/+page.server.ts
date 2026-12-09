import { error } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findPost, listPostParams } from '$lib/server/content/posts/queries';
import { findCookbook } from '$lib/server/content/tree/queries';
import { buildPostPage } from '$lib/server/post/buildPostPage';

export const entries = async () => listPostParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const cookbook = findCookbook(index, params.cookbook);
	const post = findPost(index, params.cookbook, params.id);
	if (!cookbook || !post) error(404, 'Post not found');
	return buildPostPage(cookbook, post);
};
