import { foldText } from '$lib/utils/strings/foldText';

type ScopeCandidate = { slug: string; title: string };
export type ParsedScope = { cookbook?: string; tokens: string[] };

const matchesCandidate = (prefix: string, candidate: ScopeCandidate): boolean =>
	candidate.slug.startsWith(prefix) || foldText(candidate.title).startsWith(prefix);

const scopeMatch = (
	token: string,
	candidates: readonly ScopeCandidate[]
): ScopeCandidate | undefined =>
	token.length > 1 && token.startsWith('@')
		? candidates.find((candidate) => matchesCandidate(token.slice(1), candidate))
		: undefined;

export const parseScope = (
	tokens: readonly string[],
	candidates: readonly ScopeCandidate[]
): ParsedScope => {
	const scopeIndex = tokens.findIndex((token) => scopeMatch(token, candidates) !== undefined);
	if (scopeIndex === -1) return { tokens: [...tokens] };
	return {
		cookbook: scopeMatch(tokens[scopeIndex], candidates)?.slug,
		tokens: tokens.filter((_, index) => index !== scopeIndex)
	};
};
