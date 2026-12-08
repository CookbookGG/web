import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { feedPage, listPageJsonParams } from '$lib/server/content/posts/queries';

export const prerender = true;

export const entries = async () => listPageJsonParams(await loadContent());

export const GET = async ({ params }) => {
	const page = feedPage(await loadContent(), params.cookbook, Number(params.page));
	if (!page) error(404, 'Page not found');
	return json({ posts: page.items });
};
