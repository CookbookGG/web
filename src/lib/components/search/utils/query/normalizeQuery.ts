import { foldText } from '$lib/utils/strings/foldText';

export const normalizeQuery = (query: string): string =>
	foldText(query).split(/\s+/).filter(Boolean).join(' ');
