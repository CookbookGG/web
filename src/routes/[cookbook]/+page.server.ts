import { loadContent } from '$lib/server/content';
import { listCookbookParams } from '$lib/server/content/tree/queries';

export const entries = async () => listCookbookParams(await loadContent());
