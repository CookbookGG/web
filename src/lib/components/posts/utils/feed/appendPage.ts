import type { Post } from '$lib/types/posts';

export const appendPage = (existing: readonly Post[], incoming: readonly Post[]): Post[] => {
	const seen = new Set(existing.map(({ id }) => id));
	return [...existing, ...incoming.filter(({ id }) => !seen.has(id))];
};
