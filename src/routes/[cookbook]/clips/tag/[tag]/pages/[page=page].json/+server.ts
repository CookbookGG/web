import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { listTagPageJsonParams, tagPage } from '$lib/server/content/posts/queries';

export const prerender = true;

export const entries = async () => listTagPageJsonParams(await loadContent());

export const GET = async ({ params }) => {
	const page = tagPage(await loadContent(), params.cookbook, params.tag, Number(params.page));
	if (!page) error(404, 'Page not found');
	return json({ posts: page.items });
};
