import { titleFromSlug } from '@cookbookgg/content-tools';
import type { ListedEntry } from './context';

export const titleOf = (
	entries: readonly ListedEntry[],
	slug: string,
	metaTitle: string | undefined
): string => entries.find((entry) => entry.slug === slug)?.title ?? metaTitle ?? titleFromSlug(slug);
