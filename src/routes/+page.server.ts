import { loadContent } from '$lib/server/content';
import { buildHome } from '$lib/server/home/buildHome';

export const load = async () => buildHome(await loadContent());
