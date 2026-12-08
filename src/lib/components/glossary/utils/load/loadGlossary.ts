import type { GlossaryJson } from '$lib/types/glossary';

const loads = new Map<string, Promise<GlossaryJson>>();

const fetchGlossary = async (href: string): Promise<GlossaryJson> => {
	const response = await fetch(href);
	if (!response.ok) throw new Error(`Glossary request failed: ${response.status}`);
	return (await response.json()) as GlossaryJson;
};

const forgetOnFailure = (href: string, load: Promise<GlossaryJson>): Promise<GlossaryJson> =>
	load.catch((error: unknown) => {
		loads.delete(href);
		throw error;
	});

export const loadGlossary = (href: string): Promise<GlossaryJson> => {
	const cached = loads.get(href);
	if (cached) return cached;
	const load = forgetOnFailure(href, fetchGlossary(href));
	loads.set(href, load);
	return load;
};
