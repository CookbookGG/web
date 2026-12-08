import { formatPostDate } from '$lib/utils/dates/formatPostDate';
import type { SwitcherItem } from '../../types';
import { isDirectChild } from '../scope/isDirectChild';

const TRAIL_SEPARATOR = ' / ';
const FIELD_SEPARATOR = ' · ';

export type SecondaryContext = {
	tags: readonly string[];
	scopeHref?: string;
	pageCounts: ReadonlyMap<string, number>;
};

const postFields = (item: SwitcherItem, tags: readonly string[]): string[] =>
	item.post
		? [item.post.author, formatPostDate(item.post.date), ...tags.map((tag) => `#${tag}`)]
		: [];

const pagesLabel = (count: number): string => `${count} ${count === 1 ? 'page' : 'pages'}`;

const kindLabel = (item: SwitcherItem, pageCounts: ReadonlyMap<string, number>): string =>
	item.kind === 'folder' ? pagesLabel(pageCounts.get(item.href) ?? 0) : 'Page';

export const secondaryText = (item: SwitcherItem, context: SecondaryContext): string => {
	if (item.kind === 'cookbook') return 'Cookbook';
	if (item.kind === 'glossary') return [...item.trail, 'Glossary'].join(TRAIL_SEPARATOR);
	if (item.kind === 'term') return item.definition ?? '';
	if (item.kind !== 'post' && isDirectChild(item, context.scopeHref))
		return kindLabel(item, context.pageCounts);
	return [item.trail.join(TRAIL_SEPARATOR), ...postFields(item, context.tags)]
		.filter((part) => part !== '')
		.join(FIELD_SEPARATOR);
};
