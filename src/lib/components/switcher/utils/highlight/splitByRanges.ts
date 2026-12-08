import type { Range } from './highlightRanges';

export type Segment = { text: string; match: boolean };

export const splitByRanges = (text: string, ranges: readonly Range[]): Segment[] => {
	const bounds = [0, ...ranges.flatMap(([start, end]) => [start, end]), text.length];
	return bounds
		.slice(0, -1)
		.map((start, index) => ({
			text: text.slice(start, bounds[index + 1]),
			match: index % 2 === 1
		}))
		.filter((segment) => segment.text !== '');
};
