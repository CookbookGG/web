import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findGlossary, listGlossaryParams } from '$lib/server/content/glossary/queries';
import { toGlossaryShard } from '$lib/server/switcher/toGlossaryShard';

export const prerender = true;

export const entries = async () => listGlossaryParams(await loadContent());

export const GET = async ({ params }) => {
	const glossary = findGlossary(await loadContent(), params.cookbook);
	if (!glossary) error(404, 'No glossary');
	return json(toGlossaryShard(glossary));
};
