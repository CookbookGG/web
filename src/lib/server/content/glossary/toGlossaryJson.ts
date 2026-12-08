import type { Glossary, GlossaryJson, GlossaryTerm } from '$lib/types/glossary';

const toJsonEntry = ({
	slug,
	term,
	tooltipHtml
}: GlossaryTerm): [string, { term: string; html: string }] => [slug, { term, html: tooltipHtml }];

export const toGlossaryJson = ({ terms }: Glossary): GlossaryJson => ({
	terms: Object.fromEntries(terms.map(toJsonEntry))
});
