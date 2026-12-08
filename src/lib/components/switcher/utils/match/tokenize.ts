import { foldText } from '$lib/utils/strings/foldText';

export const tokenize = (query: string): string[] =>
	foldText(query)
		.split(/\s+/)
		.filter((token) => token !== '');
