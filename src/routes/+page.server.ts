import { redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { firstCookbookHref } from '$lib/server/content/tree/queries';

export const load = async () => redirect(307, firstCookbookHref(await loadContent()));
