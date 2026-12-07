import { error, redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import {
	findRedirect,
	findSection,
	listSectionParams,
	sectionNeighbours
} from '$lib/server/content/tree/queries';

export const entries = async () => listSectionParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const section = findSection(index, params);
	if (section) return { section, neighbours: sectionNeighbours(index, params) };
	const redirected = findRedirect(index, `/${params.cookbook}/${params.guide}/${params.section}`);
	if (redirected) redirect(308, redirected.to);
	error(404, 'Section not found');
};
