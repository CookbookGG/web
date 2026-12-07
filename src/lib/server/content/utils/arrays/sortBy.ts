export const sortBy = <T>(
	items: readonly T[],
	...comparators: Array<(a: T, b: T) => number>
): T[] =>
	[...items].sort((a, b) =>
		comparators.reduce((result, compare) => (result !== 0 ? result : compare(a, b)), 0)
	);
