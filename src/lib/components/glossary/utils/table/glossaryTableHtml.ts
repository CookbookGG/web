import type { GlossaryTerm } from '$lib/types/glossary';
import { escapeHtml } from '../describe/escapeHtml';

const row = ({ slug, term, definitionHtml, bodyHtml }: GlossaryTerm): string =>
	`<tr id="${escapeHtml(slug)}"><td>${escapeHtml(term)}</td><td>${definitionHtml}${bodyHtml ?? ''}</td></tr>`;

export const glossaryTableHtml = (terms: GlossaryTerm[]): string =>
	`<table><thead><tr><th>Term</th><th>Definition</th></tr></thead><tbody>${terms.map(row).join('')}</tbody></table>`;
