import { error, json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findCookbook, listedCookbooks } from '$lib/server/content/tree/queries';
import { toPreviewShard } from '$lib/server/switcher/toPreviewShard';

export const prerender = true;

export const entries = async () =>
	listedCookbooks(await loadContent()).map(({ slug }) => ({ cookbook: slug }));

export const GET = async ({ params }) => {
	const cookbook = findCookbook(await loadContent(), params.cookbook);
	if (!cookbook) error(404, 'Unknown cookbook');
	return json(toPreviewShard(cookbook));
};
