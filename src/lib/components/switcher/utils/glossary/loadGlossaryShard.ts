import { version } from '$app/environment';
import type { GlossaryShard } from '$lib/types/switcher';

const loads = new Map<string, Promise<GlossaryShard>>();

const fetchShard = async (cookbook: string): Promise<GlossaryShard> => {
	const response = await fetch(`/${cookbook}/glossary/switcher.json?v=${version}`);
	if (!response.ok) throw new Error(`Glossary request failed: ${response.status}`);
	return (await response.json()) as GlossaryShard;
};

export const loadGlossaryShard = (cookbook: string): Promise<GlossaryShard> => {
	const cached = loads.get(cookbook);
	if (cached) return cached;
	const load = fetchShard(cookbook).catch((error: unknown) => {
		loads.delete(cookbook);
		throw error;
	});
	loads.set(cookbook, load);
	return load;
};
