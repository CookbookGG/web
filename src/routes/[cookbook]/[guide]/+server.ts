import { error, redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import {
	findGuide,
	findRedirect,
	firstSectionHref,
	listGuideParams
} from '$lib/server/content/tree/queries';

export const prerender = true;

export const entries = async () => listGuideParams(await loadContent());

export const GET = async ({ params }) => {
	const index = await loadContent();
	const redirected = findRedirect(index, `/${params.cookbook}/${params.guide}`);
	if (redirected) redirect(308, redirected.to);
	const guide = findGuide(index, params.cookbook, params.guide);
	const target = guide && firstSectionHref(guide);
	if (!target) error(404, 'Guide not found');
	redirect(307, target);
};
