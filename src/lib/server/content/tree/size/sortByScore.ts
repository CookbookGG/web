import type { Cookbook } from '$lib/types/content';
import { cookbookScore } from './cookbookScore';

export const sortByScore = (cookbooks: readonly Cookbook[]): Cookbook[] =>
	cookbooks
		.map((cookbook) => ({ cookbook, score: cookbookScore(cookbook) }))
		.sort((a, b) => b.score - a.score || a.cookbook.title.localeCompare(b.cookbook.title))
		.map(({ cookbook }) => cookbook);
