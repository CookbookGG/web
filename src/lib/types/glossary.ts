export type SeeAlso = { title: string; href: string };

export type GlossaryTerm = {
	slug: string;
	term: string;
	aliases: string[];
	definitionHtml: string;
	tooltipHtml: string;
	bodyHtml?: string;
	see: SeeAlso[];
};

export type Glossary = { cookbook: string; introHtml?: string; terms: GlossaryTerm[] };

export type GlossaryJson = { terms: Record<string, { term: string; html: string }> };
