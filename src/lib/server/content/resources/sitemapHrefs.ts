import type { Cookbook } from '$lib/types/content';
import { resourcesHref } from '$lib/utils/paths/resourcesHrefs';

export const resourcesSitemapHrefs = (listed: readonly Cookbook[]): string[] =>
	listed.filter(({ resourceCount }) => resourceCount > 0).map(({ slug }) => resourcesHref(slug));
