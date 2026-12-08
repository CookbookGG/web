import { clipsHref, tagHref } from '$lib/utils/paths/clipsHrefs';

export const listingHref =
	(cookbook: string, tag?: string) =>
	(page: number): string =>
		tag === undefined ? clipsHref(cookbook, page) : tagHref(cookbook, tag, page);
