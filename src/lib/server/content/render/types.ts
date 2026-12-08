import type { GlossaryMatcher } from '../glossary/matcher/types';

export type LoadOptions = { includeDrafts: boolean };

export type Matchers = Record<string, GlossaryMatcher>;
