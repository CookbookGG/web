import { version } from '$app/environment';
import type { PreviewShard } from '$lib/types/switcher';

const loads = new Map<string, Promise<PreviewShard>>();

const fetchShard = async (cookbook: string): Promise<PreviewShard> => {
	const response = await fetch(`/${cookbook}/previews.json?v=${version}`);
	if (!response.ok) throw new Error(`Preview request failed: ${response.status}`);
	return (await response.json()) as PreviewShard;
};

export const loadPreviewShard = (cookbook: string): Promise<PreviewShard> => {
	const cached = loads.get(cookbook);
	if (cached) return cached;
	const load = fetchShard(cookbook).catch((error: unknown) => {
		loads.delete(cookbook);
		throw error;
	});
	loads.set(cookbook, load);
	return load;
};
