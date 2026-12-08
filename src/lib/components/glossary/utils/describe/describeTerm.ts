import { loadGlossary } from '../load/loadGlossary';
import { escapeHtml } from './escapeHtml';

const slugOf = (anchor: HTMLAnchorElement): string => decodeURIComponent(anchor.hash.slice(1));

export const describeTerm = async (anchor: HTMLAnchorElement): Promise<string | null> => {
	const glossary = await loadGlossary(`${anchor.pathname}.json`);
	const entry = glossary.terms[slugOf(anchor)];
	return entry ? `<strong>${escapeHtml(entry.term)}</strong> ${entry.html}` : null;
};
