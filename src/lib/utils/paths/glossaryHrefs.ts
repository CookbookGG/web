export const glossaryHref = (cookbook: string): string => `/${cookbook}/glossary`;

export const glossaryJsonHref = (cookbook: string): string => `${glossaryHref(cookbook)}.json`;

export const termHref = (cookbook: string, slug: string): string =>
	`${glossaryHref(cookbook)}#${slug}`;
