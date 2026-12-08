import type { Cookbook } from '$lib/types/content';
import { flattenPages } from '../nodes/flattenPages';
import { htmlWordCount } from './htmlWordCount';

export const POST_WEIGHT = 40;

const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

export const cookbookPageWords = ({ items }: Pick<Cookbook, 'items'>): number =>
	sum(flattenPages(items).map(({ html }) => htmlWordCount(html)));

export const cookbookScore = (cookbook: Pick<Cookbook, 'items' | 'postCount'>): number =>
	cookbookPageWords(cookbook) + POST_WEIGHT * cookbook.postCount;
