import { error } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { toCookbookSummaries, toNavCookbook } from '$lib/server/content/tree/nav';
import { findCookbook } from '$lib/server/content/tree/queries';

export const load = async ({ params }) => {
	const index = await loadContent();
	const cookbook = findCookbook(index, params.cookbook);
	if (!cookbook) error(404, 'Cookbook not found');
	return { nav: toNavCookbook(cookbook), cookbooks: toCookbookSummaries(index, cookbook) };
};
