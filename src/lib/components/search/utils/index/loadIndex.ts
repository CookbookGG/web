import type { SearchIndex } from '$lib/types/posts';
import type { SearchablePost } from '../../types';
import { toSearchable } from './toSearchable';

const loads = new Map<string, Promise<SearchablePost[]>>();

const fetchIndex = async (href: string): Promise<SearchablePost[]> => {
	const response = await fetch(href);
	if (!response.ok) throw new Error(`Search index request failed: ${response.status}`);
	return toSearchable((await response.json()) as SearchIndex);
};

const forgetOnFailure = (
	href: string,
	load: Promise<SearchablePost[]>
): Promise<SearchablePost[]> =>
	load.catch((error: unknown) => {
		loads.delete(href);
		throw error;
	});

export const loadIndex = (href: string): Promise<SearchablePost[]> => {
	const cached = loads.get(href);
	if (cached) return cached;
	const load = forgetOnFailure(href, fetchIndex(href));
	loads.set(href, load);
	return load;
};
