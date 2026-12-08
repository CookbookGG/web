import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findGlossary, listGlossaryParams } from '$lib/server/content/glossary/queries';
import { toGlossaryJson } from '$lib/server/content/glossary/toGlossaryJson';

export const prerender = true;

export const entries = async () => listGlossaryParams(await loadContent());

export const GET = async ({ params }) => {
	const glossary = findGlossary(await loadContent(), params.cookbook);
	if (!glossary) error(404, 'No glossary');
	return json(toGlossaryJson(glossary));
};
