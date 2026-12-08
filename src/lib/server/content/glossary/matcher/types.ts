export type GlossaryMatcher = {
	pattern: RegExp;
	slugByForm: ReadonlyMap<string, string>;
	exactForms: ReadonlyMap<string, readonly string[]>;
	hrefOf: (slug: string) => string;
};

export type TermMatch = { start: number; end: number; slug: string };
