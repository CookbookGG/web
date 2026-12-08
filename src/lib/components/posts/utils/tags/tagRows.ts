import type { TagCount } from '$lib/types/posts';

export type TagRow = { tag: string; count?: number; selected: boolean; empty: boolean };

const toRow =
	(selected: readonly string[], remaining?: Map<string, number>) =>
	({ tag, count }: { tag: string; count?: number }): TagRow => {
		const shown = remaining ? (remaining.get(tag) ?? 0) : count;
		const isSelected = selected.includes(tag);
		return { tag, count: shown, selected: isSelected, empty: shown === 0 && !isSelected };
	};

const missingSelected = (tags: TagCount[], selected: readonly string[]): { tag: string }[] =>
	selected.filter((tag) => !tags.some((entry) => entry.tag === tag)).map((tag) => ({ tag }));

export const tagRows = (
	tags: TagCount[],
	selected: readonly string[],
	remaining?: Map<string, number>
): TagRow[] => [...missingSelected(tags, selected), ...tags].map(toRow(selected, remaining));
