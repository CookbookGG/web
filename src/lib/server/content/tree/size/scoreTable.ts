import type { Cookbook } from '$lib/types/content';
import { cookbookPageWords, cookbookScore } from './cookbookScore';
import { sortByScore } from './sortByScore';

const toRow = (cookbook: Cookbook) => ({
	cookbook: cookbook.title,
	pageWords: cookbookPageWords(cookbook),
	posts: cookbook.postCount,
	score: cookbookScore(cookbook)
});

export const scoreTable = (cookbooks: readonly Cookbook[]) => sortByScore(cookbooks).map(toRow);
