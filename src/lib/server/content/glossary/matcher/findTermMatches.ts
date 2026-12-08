import { foldForm } from '@cookbookgg/content-tools';
import { collapseSpaces } from '../utils/regex/collapseSpaces';
import type { GlossaryMatcher, TermMatch } from './types';

const isAccepted = ({ exactForms }: GlossaryMatcher, matched: string): boolean => {
	const exact = exactForms.get(foldForm(matched));
	return exact === undefined || exact.includes(collapseSpaces(matched));
};

const toMatch = (matcher: GlossaryMatcher) => (found: RegExpMatchArray) => ({
	start: found.index ?? 0,
	end: (found.index ?? 0) + found[0].length,
	text: found[0],
	slug: matcher.slugByForm.get(foldForm(found[0]))
});

export const findTermMatches = (text: string, matcher: GlossaryMatcher): TermMatch[] =>
	[...text.matchAll(matcher.pattern)]
		.map(toMatch(matcher))
		.filter(({ text: matched, slug }) => slug !== undefined && isAccepted(matcher, matched))
		.map(({ start, end, slug }) => ({ start, end, slug: slug as string }));
