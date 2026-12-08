import type { ValidRepo } from '@cookbookgg/content-tools';
import { buildMatcher } from './matcher/buildMatcher';
import type { GlossaryMatcher } from './matcher/types';

const toMatcherEntry = ({
	cookbook,
	meta
}: ValidRepo['glossaries'][number]): [string, GlossaryMatcher][] => {
	const matcher = buildMatcher(cookbook, meta);
	return matcher === undefined ? [] : [[cookbook, matcher]];
};

export const buildMatchers = (repo: ValidRepo): Record<string, GlossaryMatcher> =>
	Object.fromEntries(repo.glossaries.flatMap(toMatcherEntry));
