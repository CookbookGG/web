import { nodeHref } from '@cookbookgg/content-tools';
import type { Section } from '$lib/types/content';
import type { BuildContext, ListedEntry, ValidPage } from './context';
import { titleOf } from './titleOf';

export const toSection = (
	{ rendered }: BuildContext,
	entries: readonly ListedEntry[],
	page: ValidPage
): Section => {
	const slug = page.ref.path[page.ref.path.length - 1];
	return {
		...page.ref,
		kind: 'page',
		slug,
		title: titleOf(entries, slug, page.meta.title),
		href: nodeHref(page.ref),
		description: page.meta.description,
		authors: page.meta.authors ?? [],
		updated: page.meta.updated,
		html: rendered[page.path].html,
		headings: rendered[page.path].headings
	};
};
