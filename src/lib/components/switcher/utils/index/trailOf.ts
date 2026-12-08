export const ancestorHrefs = (href: string): string[] =>
	href
		.split('/')
		.slice(1, -1)
		.map((_, index, ancestors) => `/${ancestors.slice(0, index + 1).join('/')}`);

export const trailOf = (href: string, titles: ReadonlyMap<string, string>): string[] =>
	ancestorHrefs(href).flatMap((ancestor) => {
		const title = titles.get(ancestor);
		return title === undefined ? [] : [title];
	});
