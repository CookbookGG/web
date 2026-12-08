import { foldText } from '$lib/utils/strings/foldText';

const TAG_LIMIT = 3;

const queryTokens = (query: string): string[] =>
	foldText(query)
		.split(/\s+/)
		.map((token) => token.replace(/^#/, ''))
		.filter((token) => token.length > 0);

export const matchingTags = (tags: readonly string[], query: string): string[] => {
	const tokens = queryTokens(query);
	return tags.filter((tag) => tokens.some((token) => tag.includes(token))).slice(0, TAG_LIMIT);
};
