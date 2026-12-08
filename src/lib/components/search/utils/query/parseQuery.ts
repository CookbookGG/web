import type { ParsedQuery } from '../../types';
import { foldText } from '$lib/utils/strings/foldText';

const TAG_PREFIX = '#';

const wordsOf = (query: string): string[] => foldText(query).split(/\s+/).filter(Boolean);

const isTagWord = (word: string): boolean => word.startsWith(TAG_PREFIX) && word.length > 1;

export const parseQuery = (query: string): ParsedQuery => {
	const words = wordsOf(query);
	return {
		tags: words.filter(isTagWord).map((word) => word.slice(TAG_PREFIX.length)),
		terms: words.filter((word) => !isTagWord(word) && word !== TAG_PREFIX)
	};
};

export const isEmptyQuery = ({ tags, terms }: ParsedQuery): boolean =>
	tags.length === 0 && terms.length === 0;
