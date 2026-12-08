import type { GlossaryTerm } from '$lib/types/glossary';
import { letterOf } from './letterOf';

export type LetterGroup = { letter: string; id: string; terms: GlossaryTerm[] };

const idOf = (letter: string): string =>
	letter === '#' ? 'letter-other' : `letter-${letter.toLowerCase()}`;

const addTerm = (groups: readonly LetterGroup[], term: GlossaryTerm): LetterGroup[] => {
	const letter = letterOf(term.term);
	const existing = groups.find((group) => group.letter === letter);
	return existing
		? groups.map((group) =>
				group === existing ? { ...group, terms: [...group.terms, term] } : group
			)
		: [...groups, { letter, id: idOf(letter), terms: [term] }];
};

export const groupByLetter = (terms: readonly GlossaryTerm[]): LetterGroup[] =>
	terms.reduce<LetterGroup[]>(addTerm, []);
