import { normalizeQuery } from './normalizeQuery';

export const toggleTag = (query: string, tag: string): string => {
	const token = `#${tag}`;
	const words = normalizeQuery(query).split(' ').filter(Boolean);
	return (words.includes(token) ? words.filter((word) => word !== token) : [...words, token]).join(
		' '
	);
};
