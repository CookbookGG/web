import type { ElementContent } from 'hast';
import { findTermMatches } from '../../../glossary/matcher/findTermMatches';
import type { GlossaryMatcher, TermMatch } from '../../../glossary/matcher/types';
import { termLink } from './termLink';

type Cursor = { nodes: ElementContent[]; position: number };

const textNode = (value: string): ElementContent[] =>
	value === '' ? [] : [{ type: 'text', value }];

const appendMatch =
	(value: string, matcher: GlossaryMatcher) =>
	({ nodes, position }: Cursor, { start, end, slug }: TermMatch): Cursor => ({
		nodes: [
			...nodes,
			...textNode(value.slice(position, start)),
			termLink(value.slice(start, end), matcher.hrefOf(slug))
		],
		position: end
	});

export const linkText = (value: string, matcher: GlossaryMatcher): ElementContent[] => {
	const matches = findTermMatches(value, matcher);
	if (matches.length === 0) return [{ type: 'text', value }];
	const { nodes, position } = matches.reduce(appendMatch(value, matcher), {
		nodes: [],
		position: 0
	});
	return [...nodes, ...textNode(value.slice(position))];
};
