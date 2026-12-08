import { escapeHtml } from '$lib/components/glossary/utils/describe/escapeHtml';
import { highlightRanges } from '../highlight/highlightRanges';
import { queryTokens } from '../highlight/queryTokens';
import { splitByRanges } from '../highlight/splitByRanges';

const MARK_CLASS = 'bg-transparent font-semibold text-accent';

export const highlightTermHtml = (term: string, query: string): string =>
	splitByRanges(term, highlightRanges(term, queryTokens(query)))
		.map((segment) =>
			segment.match
				? `<mark class="${MARK_CLASS}">${escapeHtml(segment.text)}</mark>`
				: escapeHtml(segment.text)
		)
		.join('');
