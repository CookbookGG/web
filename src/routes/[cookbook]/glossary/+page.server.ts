import { error } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findGlossary, listGlossaryParams } from '$lib/server/content/glossary/queries';
import { glossaryBreadcrumbs } from '$lib/server/content/tree/nodes/breadcrumbs';
import { findCookbook } from '$lib/server/content/tree/queries';

export const entries = async () => listGlossaryParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const cookbook = findCookbook(index, params.cookbook);
	const glossary = findGlossary(index, params.cookbook);
	if (!cookbook || !glossary) error(404, 'Glossary not found');
	return { glossary, crumbs: glossaryBreadcrumbs(cookbook), title: cookbook.title };
};
