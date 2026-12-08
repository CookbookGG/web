import type { FeaturedPick } from '$lib/home/featured';
import { listedCookbooks } from '$lib/server/content/tree/queries';
import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';
import type { ContentIndex, Cookbook } from '$lib/types/content';
import type { FeaturedCard } from '$lib/types/home';
import { glossaryHref } from '$lib/utils/paths/glossaryHrefs';

const pageCards = (cookbook: Cookbook): FeaturedCard[] =>
	flattenPages(cookbook.items).map(({ href, title, description }) => ({
		href,
		kicker: cookbook.title,
		title,
		blurb: description ?? ''
	}));

const glossaryCard = (cookbook: Cookbook): FeaturedCard[] =>
	cookbook.glossaryCount > 0
		? [{ href: glossaryHref(cookbook.slug), kicker: cookbook.title, title: 'Glossary', blurb: '' }]
		: [];

const cardsOf = (cookbook: Cookbook): FeaturedCard[] => [
	...pageCards(cookbook),
	...glossaryCard(cookbook)
];

const withBlurb = (card: FeaturedCard, pick: FeaturedPick): FeaturedCard => ({
	...card,
	blurb: card.blurb || pick.blurb
});

const missingMessage = (hrefs: string[]): string =>
	`Featured home page picks do not exist in the content: ${hrefs.join(', ')}`;

export const toFeaturedCards = (
	index: ContentIndex,
	picks: readonly FeaturedPick[]
): FeaturedCard[] => {
	const cardsByHref = new Map(
		listedCookbooks(index)
			.flatMap(cardsOf)
			.map((card) => [card.href, card])
	);
	const missing = picks.filter(({ href }) => !cardsByHref.has(href)).map(({ href }) => href);
	if (missing.length > 0) throw new Error(missingMessage(missing));
	return picks.map((pick) => withBlurb(cardsByHref.get(pick.href)!, pick));
};
