import type { Glossary, GlossaryTerm } from '$lib/types/glossary';
import type { GlossaryEntry, GlossaryShard } from '$lib/types/switcher';

const toEntry = ({
	slug,
	term,
	aliases,
	definitionHtml,
	bodyHtml
}: GlossaryTerm): GlossaryEntry => ({ slug, term, aliases, definitionHtml, bodyHtml });

export const toGlossaryShard = ({ terms }: Glossary): GlossaryShard => ({
	terms: terms.map(toEntry)
});
