import type { GlossaryTerm } from '$lib/types/glossary';
import { escapeHtml } from '../describe/escapeHtml';

export type TableTerm = Pick<GlossaryTerm, 'slug' | 'term' | 'definitionHtml' | 'bodyHtml'>;

export type TableOptions = {
	termHtml?: (term: string) => string;
	activeSlug?: string;
};

const row =
	({ termHtml = escapeHtml, activeSlug }: TableOptions) =>
	({ slug, term, definitionHtml, bodyHtml }: TableTerm): string =>
		`<tr id="${escapeHtml(slug)}"${slug === activeSlug ? ' data-active' : ''}><td>${termHtml(term)}</td><td>${definitionHtml}${bodyHtml ?? ''}</td></tr>`;

export const glossaryTableHtml = (
	terms: readonly TableTerm[],
	options: TableOptions = {}
): string =>
	`<table><thead><tr><th>Term</th><th>Definition</th></tr></thead><tbody>${terms.map(row(options)).join('')}</tbody></table>`;
