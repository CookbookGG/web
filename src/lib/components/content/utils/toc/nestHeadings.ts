import type { Heading } from '$lib/types/content';

export type TocNode = { heading: Heading; children: TocNode[] };

const countDescendants = (head: Heading, rest: readonly Heading[]): number => {
	const next = rest.findIndex(({ depth }) => depth <= head.depth);
	return next === -1 ? rest.length : next;
};

export const nestHeadings = (headings: readonly Heading[]): TocNode[] => {
	if (headings.length === 0) return [];
	const [head, ...rest] = headings;
	const split = countDescendants(head, rest);
	return [
		{ heading: head, children: nestHeadings(rest.slice(0, split)) },
		...nestHeadings(rest.slice(split))
	];
};
