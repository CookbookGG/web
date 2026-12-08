import { foldText } from '$lib/utils/strings/foldText';
import type { SwitcherIndex } from '$lib/types/switcher';
import type { SwitcherItem } from '../../types';
import { trailOf } from './trailOf';

type ItemFields = Omit<SwitcherItem, 'key' | 'folded'>;

const withFolded = (fields: ItemFields): SwitcherItem => ({
	...fields,
	key: fields.href,
	folded: { title: foldText(fields.title), trail: foldText(fields.trail.join(' ')) }
});

const cookbookSlugOf = (href: string): string => href.split('/')[1];

export const toSwitcherItems = ({ cookbooks, nodes }: SwitcherIndex): SwitcherItem[] => {
	const titles = new Map([...cookbooks, ...nodes].map(({ href, title }) => [href, title]));
	const avatars = new Map(cookbooks.map(({ slug, avatar }) => [slug, avatar]));
	const cookbookItems = cookbooks.map(({ slug, title, href, avatar, banner, description }) =>
		withFolded({
			kind: 'cookbook',
			title,
			href,
			cookbook: slug,
			trail: [],
			avatar,
			banner,
			description
		})
	);
	const nodeItems = nodes.map(({ kind, title, href }) =>
		withFolded({
			kind,
			title,
			href,
			cookbook: cookbookSlugOf(href),
			trail: trailOf(href, titles),
			avatar: avatars.get(cookbookSlugOf(href))
		})
	);
	const glossaryItems = cookbooks
		.filter(({ glossary }) => glossary)
		.map(({ slug, title, href, avatar }) =>
			withFolded({
				kind: 'glossary',
				title: 'Glossary',
				href: `${href}/glossary`,
				cookbook: slug,
				trail: [title],
				avatar
			})
		);
	return [...cookbookItems, ...nodeItems, ...glossaryItems];
};
