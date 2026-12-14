import { error } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findResources, listResourcesParams } from '$lib/server/content/resources/queries';
import { resourcesBreadcrumbs } from '$lib/server/content/tree/nodes/breadcrumbs';
import { findCookbook } from '$lib/server/content/tree/queries';

export const entries = async () => listResourcesParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const cookbook = findCookbook(index, params.cookbook);
	const resources = findResources(index, params.cookbook);
	if (!cookbook || !resources) error(404, 'Resources not found');
	return { resources, crumbs: resourcesBreadcrumbs(cookbook), title: cookbook.title };
};
