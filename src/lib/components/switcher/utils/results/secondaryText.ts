import { formatPostDate } from '$lib/utils/dates/formatPostDate';
import type { SwitcherItem } from '../../types';

const TRAIL_SEPARATOR = ' / ';
const FIELD_SEPARATOR = ' · ';

const postFields = (item: SwitcherItem, tags: readonly string[]): string[] =>
	item.post
		? [item.post.author, formatPostDate(item.post.date), ...tags.map((tag) => `#${tag}`)]
		: [];

export const secondaryText = (item: SwitcherItem, tags: readonly string[]): string =>
	item.kind === 'cookbook'
		? 'Cookbook'
		: [item.trail.join(TRAIL_SEPARATOR), ...postFields(item, tags)]
				.filter((part) => part !== '')
				.join(FIELD_SEPARATOR);
