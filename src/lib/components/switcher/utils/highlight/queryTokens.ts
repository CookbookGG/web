import { foldText } from '$lib/utils/strings/foldText';

export const queryTokens = (query: string): string[] =>
	foldText(query)
		.split(/\s+/)
		.map((token) => token.replace(/^#/, ''))
		.filter((token) => token.length > 0);
