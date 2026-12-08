import { foldForm, type GlossaryMeta } from '@cookbookgg/content-tools';
import { termHref } from '$lib/utils/paths/glossaryHrefs';
import { compileFormsPattern } from '../utils/regex/compileFormsPattern';
import { isLinkable, toEntryForms, type EntryForms } from './entryForms';
import type { GlossaryMatcher } from './types';

const toSlugEntries = ({ slug, forms }: EntryForms): [string, string][] =>
	forms.map((form) => [foldForm(form), slug]);

const toExactEntries = ({ forms, caseSensitive }: EntryForms): [string, string[]][] =>
	caseSensitive
		? forms.map((form) => [foldForm(form), forms.filter((f) => foldForm(f) === foldForm(form))])
		: [];

export const buildMatcher = (cookbook: string, meta: GlossaryMeta): GlossaryMatcher | undefined => {
	const entries = meta.terms.filter(isLinkable).map(toEntryForms);
	const forms = entries.flatMap((entry) => entry.forms);
	return forms.length === 0
		? undefined
		: {
				pattern: compileFormsPattern(forms),
				slugByForm: new Map(entries.flatMap(toSlugEntries)),
				exactForms: new Map(entries.flatMap(toExactEntries)),
				hrefOf: (slug) => termHref(cookbook, slug)
			};
};
