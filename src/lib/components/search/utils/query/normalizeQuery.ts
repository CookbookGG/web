import { foldText } from '../text/foldText';

export const normalizeQuery = (query: string): string =>
	foldText(query).split(/\s+/).filter(Boolean).join(' ');
