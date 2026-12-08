import type { Cookbook } from '$lib/types/content';
import { glossaryHref } from '$lib/utils/paths/glossaryHrefs';

export const glossarySitemapHrefs = (listed: readonly Cookbook[]): string[] =>
	listed.filter(({ glossaryCount }) => glossaryCount > 0).map(({ slug }) => glossaryHref(slug));
