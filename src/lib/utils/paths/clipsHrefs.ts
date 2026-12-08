const cookbookHref = (cookbook: string): string => `/${cookbook}`;

const listingBase = (cookbook: string, tag?: string): string =>
	tag === undefined
		? `${cookbookHref(cookbook)}/clips`
		: `${cookbookHref(cookbook)}/clips/tag/${tag}`;

export const clipsHref = (cookbook: string, page = 1): string =>
	page <= 1 ? cookbookHref(cookbook) : `${listingBase(cookbook)}/${page}`;

export const tagHref = (cookbook: string, tag: string, page = 1): string =>
	page <= 1 ? listingBase(cookbook, tag) : `${listingBase(cookbook, tag)}/${page}`;

export const pageJsonHref = (cookbook: string, page: number, tag?: string): string =>
	`${listingBase(cookbook, tag)}/pages/${page}.json`;

export const searchIndexHref = (cookbook: string): string => `${listingBase(cookbook)}/search.json`;
