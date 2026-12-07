export const adjacent = <T>(items: readonly T[], index: number): { prev?: T; next?: T } => ({
	prev: items[index - 1],
	next: items[index + 1]
});
