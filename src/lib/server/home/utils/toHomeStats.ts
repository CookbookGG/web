import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';
import type { Cookbook } from '$lib/types/content';
import type { HomeCounts } from '$lib/types/home';

const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

export const toHomeStats = (listed: readonly Cookbook[]): HomeCounts => ({
	cookbooks: listed.length,
	pages: sum(listed.map(({ items }) => flattenPages(items).length)),
	clips: sum(listed.map(({ postCount }) => postCount))
});
