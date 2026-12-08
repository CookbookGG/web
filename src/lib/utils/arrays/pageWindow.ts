import { range } from './range';

const SPREAD = 2;

export const pageWindow = (current: number, pageCount: number): number[] =>
	[...new Set([1, ...range(current - SPREAD, current + SPREAD), pageCount])]
		.filter((n) => n >= 1 && n <= pageCount)
		.sort((a, b) => a - b);
