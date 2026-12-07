import { redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findCookbook, listCookbookParams } from '$lib/server/content/tree/queries';
import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';

export const entries = async () => listCookbookParams(await loadContent());

export const load = async ({ params }) => {
	const cookbook = findCookbook(await loadContent(), params.cookbook);
	const firstPage = cookbook && flattenPages(cookbook.items)[0];
	if (firstPage) redirect(307, firstPage.href);
};
