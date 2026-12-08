import { version } from '$app/environment';
import type { PostsShard } from '$lib/types/switcher';

const loads = new Map<string, Promise<PostsShard>>();

const fetchShard = async (cookbook: string): Promise<PostsShard> => {
	const response = await fetch(`/${cookbook}/clips/switcher.json?v=${version}`);
	if (!response.ok) throw new Error(`Posts request failed: ${response.status}`);
	return (await response.json()) as PostsShard;
};

export const loadPostsShard = (cookbook: string): Promise<PostsShard> => {
	const cached = loads.get(cookbook);
	if (cached) return cached;
	const load = fetchShard(cookbook).catch((error: unknown) => {
		loads.delete(cookbook);
		throw error;
	});
	loads.set(cookbook, load);
	return load;
};
