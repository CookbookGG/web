import type { GlossaryMatcher } from '../glossary/matcher/types';
import type { Matchers } from './types';

export const matcherFor = (
	matchers: Matchers,
	cookbook: string,
	glossaryLinks: boolean | undefined
): GlossaryMatcher | undefined => (glossaryLinks === false ? undefined : matchers[cookbook]);
