import { error, redirect } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { findCookbook, findRedirect } from '$lib/server/content/tree/queries';
import { breadcrumbsFor } from '$lib/server/content/tree/nodes/breadcrumbs';
import { findNode } from '$lib/server/content/tree/nodes/findNode';
import { pageNeighbours } from '$lib/server/content/tree/nodes/neighbours';
import { listNodeParams } from '$lib/server/content/tree/nodes/params';
import { toNavFolder } from '$lib/server/content/tree/nodes/toNav';

export const entries = async () => listNodeParams(await loadContent());

export const load = async ({ params }) => {
	const index = await loadContent();
	const cookbook = findCookbook(index, params.cookbook);
	const segments = params.path.split('/');
	const node = cookbook && findNode(cookbook.items, segments);
	const crumbs = cookbook && node ? breadcrumbsFor(cookbook, segments) : [];
	if (cookbook && node?.kind === 'page') {
		return {
			kind: 'page' as const,
			section: node,
			crumbs,
			neighbours: pageNeighbours(cookbook, node.href)
		};
	}
	if (node?.kind === 'folder')
		return { kind: 'folder' as const, folder: toNavFolder(node), crumbs };
	const redirected = findRedirect(index, `/${params.cookbook}/${params.path}`);
	if (redirected) redirect(308, redirected.to);
	error(404, 'Page not found');
};
